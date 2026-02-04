export interface CpuState {
    v: Uint8Array;      // V0–VF
    i: number;          // index register
    pc: number;         // program counter
    sp: number;         // stack pointer
    stack: Uint16Array;
    delay: number;
    sound: number;
    // XO-CHIP extras
    hp48Flags: Uint8Array;
    plane: number;      // active bitplanes
}

export interface Emulator {
    reset(): void;
    loadRom(rom: Uint8Array): void;
    tick(cycles: number): void;
    setKey(key: number, pressed: boolean): void;
    getFramebuffer(): Uint8Array; // or custom type
}


export interface Arguments {
    /**
     * Main Operation
     * 
     * Nibble Map: `X---`
     */
    operation: number,
    /**
     * Register Adress
     * 
     * Nibble Map: `-X--`
     */
    x: number,
    /**
     * Register Adress
     * 
     * Nibble Map: `--X-`
     */
    y: number,
    /**
     * Last Nibble
     * 
     * Nibble Map: `---X`
     */
    n: number,
    /**
     * Second Byte
     * 
     * Nibble Map: `--XX`
     */
    nn: number,
    /**
     * 3 bytes
     * 
     * Nibble Map: `-XXX`
     */
    nnn: number
}