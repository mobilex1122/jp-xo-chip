import Cpu from "./Cpu";
import Display from "./Display";
import Memory from "./Memory";

export default class Emulator {

    private display:Display;
    private mem:Memory;
    private cpu:Cpu;

    constructor(canvas:HTMLElement | null) {
        if (!canvas) throw new Error("NO SCREEN!!");
        this.display = new Display(canvas as HTMLCanvasElement);
        this.mem = new Memory();
        this.cpu = new Cpu(this.mem,this.display);
    }

    step() {
        this.cpu.step();
    }

    loadRom(rom:Uint8Array) {
        this.mem.loadRom(rom)
    }

    bindControlElements() {
        const controlElements = document.querySelectorAll("[emu-element]");

            controlElements.forEach(ce => {
            switch (ce.getAttribute("emu-element")) {
                case "step":
                ce.addEventListener("click", () => this.cpu.step());
                break;
            }
        });
    }
}