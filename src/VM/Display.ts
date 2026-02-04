export default class Display {
    private scr:boolean[] = [];
    private ctx: CanvasRenderingContext2D;
    constructor(canvasEL:HTMLCanvasElement) {
        for (let i = 0; i < 64*32; i++) {
            this.scr.push(true);
        }
        canvasEL.width = 64;
        canvasEL.height = 32;
        const tmpctx =canvasEL.getContext("2d");
        canvasEL.style.imageRendering = "pixelated";
        canvasEL.style.border = "2px black solid";
    
        if (tmpctx) {
            this.ctx = tmpctx;
            this.ctx.imageSmoothingEnabled = false;
            this.ctx.fillStyle = "#000000";
            this.ctx.fillRect(0,0,64,32);
        } else {
            throw new Error("Failed to find Context");
        }
        this.draw()
    }

    setPixel(x:number,y:number) {
        const i = x+y*64;
        if (i < this.scr.length) {
            var pixelBefore = this.scr[i];
            this.scr[i] = !this.scr[i];
            return this.scr[i] != pixelBefore && this.scr[i] == false;
        }
        return false;
    }

    clear() {
        for (let i = 0; i < 64*32; i++) {
            this.scr[i] = false;
        }
    }

    draw() {
        this.ctx.fillStyle = "#00000050";
        this.ctx.fillRect(0,0,64,32);
        this.ctx.fillStyle = "#ffffff";
        this.scr.forEach((state,index) => {
            const x = index % 64;
            const y = Math.floor(index / 64);
            if (state == true) {
                this.ctx.fillRect(x,y,1,1);
            }
        })
    }
}