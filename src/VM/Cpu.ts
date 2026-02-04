import type Display from "./Display";
import type { Arguments, CpuState } from "./interfaces";
import type Memory from "./Memory";

export default class Cpu {
    private state: CpuState;
    private memory: Memory;
    private display: Display;
    constructor(memory:Memory, display: Display) {
        this.memory = memory;
        this.display = display;
        this.state = {
            v: new Uint8Array(16),
            i: 0,
            pc: 0x200,
            sp: 0,
            stack: new Uint16Array(16),
            delay: 0,
            sound: 0,
            hp48Flags: new Uint8Array(16),
            plane: 1
        }

        memory.debugMem();
    }

    step():void {
        const { pc } = this.state;
        console.group("STEP", `[pc:${pc}]`);
        const hi = this.memory.read8(pc);
        const lo = this.memory.read8(pc + 1);
        const opcode = (hi << 8) | lo;
        this.state.pc += 2;
        this.execute(opcode);
        console.groupEnd();
        this.display.draw();
    }

    pushStack(n:number) {
        console.debug("Push Stack")
        var { stack, sp } = this.state;
        stack[sp] = n & 0xFF;
        sp += 1;
    }
    popStack() {
        console.debug("Pop Stack")
        var { stack, sp } = this.state;
        sp -= 1;
        if (sp < 0) sp = 0;
        return stack[sp];
    }

    getReg(id:number):number {
        return this.state.v[id & 0x000F];
    }
    setReg(id:number,val: number) {
        return this.state.v[id & 0x000F] = val & 0x00FF;
    }
    
    execute(op:number) {
        console.group("OP:", op.toString(16).padStart(4,"0"));
        
        const args:Arguments = {
            operation:  (op & 0xf000) >>> 12,
            x:          (op & 0x0f00) >>>  8,
            y:          (op & 0x00f0) >>>  4,
            n:           op & 0x000f,
            nn:          op & 0x00ff,
            nnn:         op & 0x0fff,
        }
        console.log("Args:",args);
        switch (args.operation) {
            case 0x0: // MARK: SYSTEM SUBROUTINES
                switch (args.nnn) {
                    case 0x0EF: // IDK WHY
                    case 0x0E0:
                        console.log("Clear Screen");
                        this.display.clear();
                        break;
                    case 0x0EE:
                        console.log("Return Subroutine");
                        this.state.pc = this.popStack();
                        break;
                    default:
                        console.warn("UNIMPLEMENTED SYSTEM SUBROUTINE")
                }
                break;
            // MARK: JUMP OPERATIONS
            case 0x1: 
                console.log("Jump ", args.nnn);
                this.state.pc = args.nnn;
                break;
            case 0x2:
                console.log("Start Subroutine", args.nnn);
                this.pushStack(this.state.pc);
                this.state.pc = args.nnn;
                break;
            // MARK: IF STATEMENTS
            case 0x3:
                console.log("IF X == NN");
                if (this.getReg(args.x) == args.nn) this.state.pc += 2;
                break;
            case 0x4:
                console.log("IF X != NN");
                if (this.getReg(args.x) != args.nn) this.state.pc += 2;
                break;
            case 0x5:
                console.log("IF X == Y");
                if (this.getReg(args.x) == this.getReg(args.y)) this.state.pc += 2;
                break;
            case 0x9:
                console.log("IF X != Y");
                if (this.getReg(args.x) != this.getReg(args.y)) this.state.pc += 2;
                break;
            // MARK: REG OP
            case 0x6:
                console.log("SET X = NN");
                this.setReg(args.x,args.nn);
                break;
            case 0x7:
                console.log("ADD X + NN");
                const addConstResult = this.getReg(args.x) + args.nn;
                this.setReg(args.x,addConstResult);
                break;
            case 0xA:
                console.log("SET INDEX = NNN");
                this.state.i = args.nnn;
                break;
            // MARK: DRAW
            case 0xD:
                console.log("DRAW");
                const startPos = {
                    x: this.getReg(args.x) & 63,
                    y: this.getReg(args.y) & 31
                }
                for (var partAddress = 0;partAddress < args.n;partAddress++) {
                    const sprpart = this.memory.read8(this.state.i +partAddress);
                    for (var sproff = 0; sproff < 8; sproff++) {
                        if (((sprpart >> 7 - sproff) & 1) == 1) {
                            const px = startPos.x + sproff
                            const py = startPos.y + partAddress
                            this.display.setPixel(px,py)
                        }
                    }
                }
                break;
            default:
                console.warn("UNIMPLEMENTED OP")
        }
        console.groupEnd();
    }
}