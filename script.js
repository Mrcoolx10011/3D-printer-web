// 3D Printer Control Panel Script

class PrinterController {
    constructor() {
        this.isConnected = false;
        this.isPrinting = false;
        this.isPaused = false;
        this.currentFile = null;
        this.printProgress = 0;
        this.stepSize = 10;
        
        // Simulated printer state
        this.printerState = {
            hotendTemp: 0,
            hotendTarget: 0,
            bedTemp: 0,
            bedTarget: 0,
            posX: 0,
            posY: 0,
            posZ: 0,
            state: 'Idle'
        };
        
        this.initializeEventListeners();
        this.startSimulation();
    }
    
    initializeEventListeners() {
        // File upload
        document.getElementById('fileInput').addEventListener('change', (e) => this.handleFileSelect(e));
        
        // Print control
        document.getElementById('startBtn').addEventListener('click', () => this.startPrint());
        document.getElementById('pauseBtn').addEventListener('click', () => this.pausePrint());
        document.getElementById('stopBtn').addEventListener('click', () => this.stopPrint());
        
        // Connection
        document.getElementById('connectBtn').addEventListener('click', () => this.connect());
        document.getElementById('disconnectBtn').addEventListener('click', () => this.disconnect());
        
        // Temperature control
        document.getElementById('setHotend').addEventListener('click', () => this.setHotendTemp());
        document.getElementById('setBed').addEventListener('click', () => this.setBedTemp());
        document.getElementById('cooldownBtn').addEventListener('click', () => this.cooldown());
        
        // Manual control
        document.querySelectorAll('.move-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleMove(e));
        });
        
        document.getElementById('homeXY').addEventListener('click', () => this.homeXY());
        document.getElementById('homeZ').addEventListener('click', () => this.homeZ());
        
        document.getElementById('stepSize').addEventListener('change', (e) => {
            this.stepSize = parseFloat(e.target.value);
        });
        
        // Console
        document.getElementById('sendCommand').addEventListener('click', () => this.sendCommand());
        document.getElementById('consoleInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendCommand();
        });
    }
    
    handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
            this.currentFile = file;
            document.getElementById('fileName').textContent = file.name;
            this.logConsole(`File selected: ${file.name}`, 'success');
            if (this.isConnected) {
                document.getElementById('startBtn').disabled = false;
            }
        }
    }
    
    connect() {
        const port = document.getElementById('printerPort').value;
        const baudRate = document.getElementById('baudRate').value;
        
        this.logConsole(`Connecting to ${port} at ${baudRate} baud...`);
        
        // Simulate connection
        setTimeout(() => {
            this.isConnected = true;
            this.updateConnectionStatus();
            this.logConsole('Connected successfully!', 'success');
            
            document.getElementById('connectBtn').disabled = true;
            document.getElementById('disconnectBtn').disabled = false;
            
            if (this.currentFile) {
                document.getElementById('startBtn').disabled = false;
            }
        }, 1000);
    }
    
    disconnect() {
        this.logConsole('Disconnecting...');
        
        this.isConnected = false;
        this.isPrinting = false;
        this.isPaused = false;
        
        this.updateConnectionStatus();
        this.logConsole('Disconnected', 'error');
        
        document.getElementById('connectBtn').disabled = false;
        document.getElementById('disconnectBtn').disabled = true;
        document.getElementById('startBtn').disabled = true;
        document.getElementById('pauseBtn').disabled = true;
        document.getElementById('stopBtn').disabled = true;
    }
    
    startPrint() {
        if (!this.isConnected || !this.currentFile) return;
        
        if (this.isPaused) {
            this.isPaused = false;
            this.logConsole('Print resumed', 'success');
        } else {
            this.isPrinting = true;
            this.printProgress = 0;
            this.printerState.state = 'Printing';
            this.logConsole(`Starting print: ${this.currentFile.name}`, 'success');
        }
        
        document.getElementById('startBtn').disabled = true;
        document.getElementById('pauseBtn').disabled = false;
        document.getElementById('stopBtn').disabled = false;
        
        this.updatePrinterState();
        this.simulatePrint();
    }
    
    pausePrint() {
        if (!this.isPrinting) return;
        
        this.isPaused = true;
        this.printerState.state = 'Paused';
        this.logConsole('Print paused', 'success');
        
        document.getElementById('startBtn').disabled = false;
        document.getElementById('pauseBtn').disabled = true;
        
        this.updatePrinterState();
    }
    
    stopPrint() {
        if (!this.isPrinting && !this.isPaused) return;
        
        this.isPrinting = false;
        this.isPaused = false;
        this.printProgress = 0;
        this.printerState.state = 'Idle';
        this.logConsole('Print stopped', 'error');
        
        document.getElementById('startBtn').disabled = false;
        document.getElementById('pauseBtn').disabled = true;
        document.getElementById('stopBtn').disabled = true;
        
        this.updatePrinterState();
        this.updateProgress();
    }
    
    simulatePrint() {
        if (!this.isPrinting || this.isPaused) return;
        
        this.printProgress += Math.random() * 2;
        
        if (this.printProgress >= 100) {
            this.printProgress = 100;
            this.isPrinting = false;
            this.printerState.state = 'Complete';
            this.logConsole('Print completed!', 'success');
            
            document.getElementById('startBtn').disabled = false;
            document.getElementById('pauseBtn').disabled = true;
            document.getElementById('stopBtn').disabled = true;
        }
        
        this.updateProgress();
        this.updatePrinterState();
        
        if (this.isPrinting) {
            setTimeout(() => this.simulatePrint(), 500);
        }
    }
    
    setHotendTemp() {
        const target = parseInt(document.getElementById('hotendTarget').value);
        this.printerState.hotendTarget = target;
        this.logConsole(`Setting hotend temperature to ${target}°C`, 'success');
    }
    
    setBedTemp() {
        const target = parseInt(document.getElementById('bedTarget').value);
        this.printerState.bedTarget = target;
        this.logConsole(`Setting bed temperature to ${target}°C`, 'success');
    }
    
    cooldown() {
        this.printerState.hotendTarget = 0;
        this.printerState.bedTarget = 0;
        document.getElementById('hotendTarget').value = 0;
        document.getElementById('bedTarget').value = 0;
        this.logConsole('Cooling down...', 'success');
    }
    
    handleMove(event) {
        if (!this.isConnected) {
            this.logConsole('Not connected to printer', 'error');
            return;
        }
        
        const axis = event.target.dataset.axis;
        const distance = parseFloat(event.target.dataset.distance) || this.stepSize;
        
        if (axis === 'x') {
            this.printerState.posX += distance;
        } else if (axis === 'y') {
            this.printerState.posY += distance;
        } else if (axis === 'z') {
            this.printerState.posZ += distance;
        }
        
        this.logConsole(`Moving ${axis.toUpperCase()} by ${distance}mm`);
        this.updatePrinterState();
    }
    
    homeXY() {
        if (!this.isConnected) {
            this.logConsole('Not connected to printer', 'error');
            return;
        }
        
        this.printerState.posX = 0;
        this.printerState.posY = 0;
        this.logConsole('Homing X and Y axes', 'success');
        this.updatePrinterState();
    }
    
    homeZ() {
        if (!this.isConnected) {
            this.logConsole('Not connected to printer', 'error');
            return;
        }
        
        this.printerState.posZ = 0;
        this.logConsole('Homing Z axis', 'success');
        this.updatePrinterState();
    }
    
    sendCommand() {
        const input = document.getElementById('consoleInput');
        const command = input.value.trim();
        
        if (!command) return;
        
        if (!this.isConnected) {
            this.logConsole('Not connected to printer', 'error');
            return;
        }
        
        this.logConsole(`> ${command}`);
        this.logConsole('ok', 'success');
        
        input.value = '';
    }
    
    startSimulation() {
        setInterval(() => {
            // Simulate temperature changes
            if (this.printerState.hotendTemp < this.printerState.hotendTarget) {
                this.printerState.hotendTemp += Math.random() * 5;
            } else if (this.printerState.hotendTemp > this.printerState.hotendTarget) {
                this.printerState.hotendTemp -= Math.random() * 3;
            }
            
            if (this.printerState.bedTemp < this.printerState.bedTarget) {
                this.printerState.bedTemp += Math.random() * 2;
            } else if (this.printerState.bedTemp > this.printerState.bedTarget) {
                this.printerState.bedTemp -= Math.random() * 1.5;
            }
            
            // Keep temps in bounds
            this.printerState.hotendTemp = Math.max(0, Math.min(this.printerState.hotendTemp, this.printerState.hotendTarget + 5));
            this.printerState.bedTemp = Math.max(0, Math.min(this.printerState.bedTemp, this.printerState.bedTarget + 5));
            
            this.updateTemperatures();
        }, 1000);
    }
    
    updateConnectionStatus() {
        const statusIndicator = document.getElementById('connectionStatus');
        const statusText = statusIndicator.querySelector('.status-text');
        
        if (this.isConnected) {
            statusIndicator.classList.add('connected');
            statusText.textContent = 'Connected';
        } else {
            statusIndicator.classList.remove('connected');
            statusText.textContent = 'Disconnected';
        }
    }
    
    updatePrinterState() {
        document.getElementById('printerState').textContent = this.printerState.state;
        document.getElementById('posX').textContent = `${this.printerState.posX.toFixed(1)} mm`;
        document.getElementById('posY').textContent = `${this.printerState.posY.toFixed(1)} mm`;
        document.getElementById('posZ').textContent = `${this.printerState.posZ.toFixed(1)} mm`;
    }
    
    updateTemperatures() {
        const hotendCurrent = Math.round(this.printerState.hotendTemp);
        const hotendTarget = this.printerState.hotendTarget;
        const bedCurrent = Math.round(this.printerState.bedTemp);
        const bedTarget = this.printerState.bedTarget;
        
        document.getElementById('hotendTemp').textContent = `${hotendCurrent}°C / ${hotendTarget}°C`;
        document.getElementById('bedTemp').textContent = `${bedCurrent}°C / ${bedTarget}°C`;
        
        // Update temperature bars
        const hotendPercent = hotendTarget > 0 ? (hotendCurrent / hotendTarget) * 100 : 0;
        const bedPercent = bedTarget > 0 ? (bedCurrent / bedTarget) * 100 : 0;
        
        document.getElementById('hotendFill').style.width = `${Math.min(hotendPercent, 100)}%`;
        document.getElementById('bedFill').style.width = `${Math.min(bedPercent, 100)}%`;
    }
    
    updateProgress() {
        document.getElementById('printProgress').textContent = `${Math.round(this.printProgress)}%`;
        document.getElementById('progressFill').style.width = `${this.printProgress}%`;
    }
    
    logConsole(message, type = '') {
        const console = document.getElementById('console');
        const line = document.createElement('div');
        line.className = `console-line ${type}`;
        
        const timestamp = new Date().toLocaleTimeString();
        line.textContent = `[${timestamp}] ${message}`;
        
        console.appendChild(line);
        console.scrollTop = console.scrollHeight;
        
        // Keep only last 100 lines
        while (console.children.length > 100) {
            console.removeChild(console.firstChild);
        }
    }
}

// Initialize the controller when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new PrinterController();
});
