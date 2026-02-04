import { getFont } from "./Font";

const MEMORY_SIZE = 0x10000 as const;

export default class Memory {
    private mem = new Uint8Array(MEMORY_SIZE);

    constructor() {
        this.mem.set(getFont(),0x050);
    }

    read8(addr: number):number {
        return this.mem[addr & 0xffff]; // & by 0xffff to make sure it fits correctly
    }
    write8(addr: number, value:number):void {
        this.mem[addr & 0xffff] = value & 0xff;
    }

    loadRom(rom: Uint8Array, offset = 0x200) {
        this.mem.set(rom,offset);
    }

    debugMem() {
        
    }


}