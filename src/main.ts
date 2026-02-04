import "./style.css";

import ibmLogo from "./ROMS/ibm-logo";
import Emulator from "./VM/Emulator";


const emu = new Emulator(document.getElementById("screen"))
emu.loadRom(ibmLogo());
emu.bindControlElements();