// Operacja Dostawa 3D - Main Game File
class Game {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.player = null;
        this.shop = null;
        this.money = 1000;
        this.shopItems = [];
        this.ownedItems = [];
        this.shopLevel = 1;
        this.customers = [];
        this.score = 0;
        
        // Mobile controls
        this.joystick = {
            active: false,
            startX: 0,
            startY: 0,
            deltaX: 0,
            deltaY: 0
        };
        
        this.playerMovement = {
            forward: 0,
            right: 0
        };
        
        this.init();
    }
    
    init() {
        this.setupScene();
        this.setupPlayer();
        this.setupShop();
        this.setupLighting();
        this.setupControls();
        this.setupUI();
        this.animate();
        
        // Hide loading screen
        setTimeout(() => {
            document.getElementById('loading').style.display = 'none';
        }, 2000);
    }
    
    setupScene() {
        // Scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87CEEB);
        
        // Camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 10, 15);
        this.camera.lookAt(0, 0, 0);
        
        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: document.getElementById('gameCanvas'),
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        // Texture loader
        const textureLoader = new THREE.TextureLoader();
        
        // Ground with grass texture
        const groundGeometry = new THREE.PlaneGeometry(50, 50);
        const grassTexture = textureLoader.load('textures/grass-texture.svg');
        grassTexture.wrapS = THREE.RepeatWrapping;
        grassTexture.wrapT = THREE.RepeatWrapping;
        grassTexture.repeat.set(8, 8);
        const groundMaterial = new THREE.MeshLambertMaterial({ 
            map: grassTexture,
            color: 0xAAFFAA 
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);
        
        // Buildings/Environment
        this.createEnvironment();
    }
    
    createEnvironment() {
        // Load SVG textures
        const textureLoader = new THREE.TextureLoader();
        
        // Shop building with brick texture
        const shopGeometry = new THREE.BoxGeometry(8, 6, 8);
        const brickTexture = textureLoader.load('textures/brick-texture.svg');
        brickTexture.wrapS = THREE.RepeatWrapping;
        brickTexture.wrapT = THREE.RepeatWrapping;
        brickTexture.repeat.set(2, 2);
        const shopMaterial = new THREE.MeshLambertMaterial({ 
            map: brickTexture,
            color: 0xFFAAAA 
        });
        this.shop = new THREE.Mesh(shopGeometry, shopMaterial);
        this.shop.position.set(0, 3, 0);
        this.shop.castShadow = true;
        this.scene.add(this.shop);
        
        // Shop roof with wood texture
        const roofGeometry = new THREE.ConeGeometry(6, 3, 4);
        const woodTexture = textureLoader.load('textures/wood-texture.svg');
        woodTexture.wrapS = THREE.RepeatWrapping;
        woodTexture.wrapT = THREE.RepeatWrapping;
        const roofMaterial = new THREE.MeshLambertMaterial({ 
            map: woodTexture,
            color: 0xCC9966
        });
        const roof = new THREE.Mesh(roofGeometry, roofMaterial);
        roof.position.set(0, 7.5, 0);
        roof.rotation.y = Math.PI / 4;
        this.scene.add(roof);
        
        // Shop sign with SVG texture
        const signGeometry = new THREE.PlaneGeometry(4, 1);
        const signTexture = textureLoader.load('textures/shop-sign.svg');
        const signMaterial = new THREE.MeshLambertMaterial({ 
            map: signTexture,
            transparent: true 
        });
        const sign = new THREE.Mesh(signGeometry, signMaterial);
        sign.position.set(0, 5, 4.1);
        this.scene.add(sign);
        
        // Decorative items around shop
        this.createDecorations();
    }
    
    createDecorations() {
        // Trees
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const radius = 15 + Math.random() * 10;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            
            // Tree trunk
            const trunkGeometry = new THREE.CylinderGeometry(0.3, 0.5, 4);
            const trunkMaterial = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
            const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
            trunk.position.set(x, 2, z);
            this.scene.add(trunk);
            
            // Tree leaves
            const leavesGeometry = new THREE.SphereGeometry(2);
            const leavesMaterial = new THREE.MeshLambertMaterial({ color: 0x228B22 });
            const leaves = new THREE.Mesh(leavesGeometry, leavesMaterial);
            leaves.position.set(x, 5, z);
            this.scene.add(leaves);
        }
        
        // Road
        const roadGeometry = new THREE.PlaneGeometry(4, 50);
        const roadMaterial = new THREE.MeshLambertMaterial({ color: 0x696969 });
        const road = new THREE.Mesh(roadGeometry, roadMaterial);
        road.rotation.x = -Math.PI / 2;
        road.position.set(12, 0.1, 0);
        this.scene.add(road);
    }
    
    setupPlayer() {
        // Player (delivery person)
        const playerGeometry = new THREE.CapsuleGeometry(0.5, 2);
        const playerMaterial = new THREE.MeshLambertMaterial({ color: 0x4169E1 });
        this.player = new THREE.Mesh(playerGeometry, playerMaterial);
        this.player.position.set(5, 1.5, 5);
        this.player.castShadow = true;
        this.scene.add(this.player);
        
        // Player hat
        const hatGeometry = new THREE.CylinderGeometry(0.7, 0.7, 0.2);
        const hatMaterial = new THREE.MeshLambertMaterial({ color: 0xFF0000 });
        const hat = new THREE.Mesh(hatGeometry, hatMaterial);
        hat.position.set(0, 1.3, 0);
        this.player.add(hat);
    }
    
    setupLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
        this.scene.add(ambientLight);
        
        // Directional light (sun)
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 20, 5);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 50;
        directionalLight.shadow.camera.left = -25;
        directionalLight.shadow.camera.right = 25;
        directionalLight.shadow.camera.top = 25;
        directionalLight.shadow.camera.bottom = -25;
        this.scene.add(directionalLight);
    }
    
    setupControls() {
        // Joystick controls
        const joystick = document.getElementById('joystick');
        const joystickKnob = document.getElementById('joystickKnob');
        
        const handleStart = (e) => {
            e.preventDefault();
            this.joystick.active = true;
            const rect = joystick.getBoundingClientRect();
            this.joystick.startX = rect.left + rect.width / 2;
            this.joystick.startY = rect.top + rect.height / 2;
        };
        
        const handleMove = (e) => {
            if (!this.joystick.active) return;
            e.preventDefault();
            
            const touch = e.touches ? e.touches[0] : e;
            const deltaX = touch.clientX - this.joystick.startX;
            const deltaY = touch.clientY - this.joystick.startY;
            
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            const maxDistance = 40;
            
            if (distance <= maxDistance) {
                joystickKnob.style.transform = `translate(${deltaX - 20}px, ${deltaY - 20}px)`;
                this.joystick.deltaX = deltaX / maxDistance;
                this.joystick.deltaY = deltaY / maxDistance;
            } else {
                const angle = Math.atan2(deltaY, deltaX);
                const limitedX = Math.cos(angle) * maxDistance;
                const limitedY = Math.sin(angle) * maxDistance;
                joystickKnob.style.transform = `translate(${limitedX - 20}px, ${limitedY - 20}px)`;
                this.joystick.deltaX = limitedX / maxDistance;
                this.joystick.deltaY = limitedY / maxDistance;
            }
            
            this.playerMovement.right = this.joystick.deltaX;
            this.playerMovement.forward = -this.joystick.deltaY;
        };
        
        const handleEnd = (e) => {
            e.preventDefault();
            this.joystick.active = false;
            joystickKnob.style.transform = 'translate(-20px, -20px)';
            this.joystick.deltaX = 0;
            this.joystick.deltaY = 0;
            this.playerMovement.right = 0;
            this.playerMovement.forward = 0;
        };
        
        // Touch events
        joystick.addEventListener('touchstart', handleStart);
        document.addEventListener('touchmove', handleMove);
        document.addEventListener('touchend', handleEnd);
        
        // Mouse events for testing
        joystick.addEventListener('mousedown', handleStart);
        document.addEventListener('mousemove', handleMove);
        document.addEventListener('mouseup', handleEnd);
        
        // Window resize
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
    
    setupUI() {
        // Shop items data
        this.shopItems = [
            { id: 'product1', name: 'Chleb', price: 50, income: 10, icon: '🍞' },
            { id: 'product2', name: 'Mleko', price: 80, income: 15, icon: '🥛' },
            { id: 'product3', name: 'Jabłka', price: 120, income: 25, icon: '🍎' },
            { id: 'product4', name: 'Mięso', price: 200, income: 40, icon: '🥩' },
            { id: 'upgrade1', name: 'Większy sklep', price: 500, type: 'upgrade', icon: '🏪' },
            { id: 'upgrade2', name: 'Szybszy serwis', price: 800, type: 'upgrade', icon: '⚡' },
            { id: 'upgrade3', name: 'Więcej klientów', price: 1200, type: 'upgrade', icon: '👥' }
        ];
        
        // Shop button
        document.getElementById('shopButton').addEventListener('click', () => {
            this.openShop();
        });
        
        // Auto-generate income
        setInterval(() => {
            this.generateIncome();
        }, 3000);
        
        // Add customer spawning
        setInterval(() => {
            this.spawnCustomer();
        }, 5000);
        
        this.updateUI();
    }
    
    openShop() {
        const shopPanel = document.getElementById('shopPanel');
        const shopItemsContainer = document.getElementById('shopItems');
        
        shopItemsContainer.innerHTML = '';
        
        this.shopItems.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'shop-item';
            
            const canAfford = this.money >= item.price;
            const isOwned = this.ownedItems.includes(item.id);
            
            itemDiv.innerHTML = `
                <div>
                    <span style="font-size: 20px;">${item.icon}</span>
                    <strong>${item.name}</strong><br>
                    <small>${item.income ? `Dochód: ${item.income}zł/3s` : 'Ulepszenie sklepu'}</small>
                </div>
                <div>
                    <div style="margin-bottom: 5px;">💰 ${item.price}zł</div>
                    <button ${!canAfford || isOwned ? 'disabled' : ''} onclick="game.buyItem('${item.id}')">
                        ${isOwned ? 'Kupione' : 'Kup'}
                    </button>
                </div>
            `;
            
            shopItemsContainer.appendChild(itemDiv);
        });
        
        shopPanel.style.display = 'block';
    }
    
    buyItem(itemId) {
        const item = this.shopItems.find(i => i.id === itemId);
        if (!item || this.money < item.price || this.ownedItems.includes(itemId)) return;
        
        this.money -= item.price;
        this.ownedItems.push(itemId);
        
        // Apply upgrade effects
        if (item.type === 'upgrade') {
            this.applyUpgrade(item);
        }
        
        this.updateUI();
        this.openShop(); // Refresh shop display
        
        // Visual feedback
        this.createFloatingText(`-${item.price}zł`, this.player.position, 0xff0000);
        
        // Sound effect simulation with vibration (mobile)
        if (navigator.vibrate) {
            navigator.vibrate(100);
        }
        
        // Shop upgrade animation
        if (item.type === 'upgrade') {
            this.animateShopUpgrade();
        }
    }
    
    animateShopUpgrade() {
        // Simple scale animation for shop upgrades
        const originalScale = { ...this.shop.scale };
        const targetScale = 1.1;
        let progress = 0;
        
        const animate = () => {
            progress += 0.05;
            const scale = originalScale.x + (targetScale - originalScale.x) * Math.sin(progress * Math.PI);
            this.shop.scale.set(scale, scale, scale);
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                this.shop.scale.set(originalScale.x, originalScale.y, originalScale.z);
            }
        };
        animate();
    }
    
    applyUpgrade(upgrade) {
        switch(upgrade.id) {
            case 'upgrade1':
                // Make shop bigger
                this.shop.scale.set(1.2, 1.2, 1.2);
                break;
            case 'upgrade2':
                // Faster service (reduce income interval)
                break;
            case 'upgrade3':
                // More customers (increase base income)
                break;
        }
    }
    
    generateIncome() {
        let totalIncome = 0;
        
        this.ownedItems.forEach(itemId => {
            const item = this.shopItems.find(i => i.id === itemId);
            if (item && item.income) {
                totalIncome += item.income;
            }
        });
        
        if (totalIncome > 0) {
            this.money += totalIncome;
            this.createFloatingText(`+${totalIncome}zł`, this.shop.position, 0x00ff00);
            this.updateUI();
        }
    }
    
    createFloatingText(text, position, color) {
        // Create floating text effect with HTML overlay
        const textElement = document.createElement('div');
        textElement.style.position = 'absolute';
        textElement.style.pointerEvents = 'none';
        textElement.style.color = color === 0x00ff00 ? '#4CAF50' : '#f44336';
        textElement.style.fontSize = '20px';
        textElement.style.fontWeight = 'bold';
        textElement.style.zIndex = '1000';
        textElement.style.textShadow = '2px 2px 4px rgba(0,0,0,0.8)';
        textElement.textContent = text;
        
        // Convert 3D position to screen coordinates
        const vector = new THREE.Vector3(position.x, position.y + 2, position.z);
        vector.project(this.camera);
        
        const x = (vector.x * 0.5 + 0.5) * window.innerWidth;
        const y = (vector.y * -0.5 + 0.5) * window.innerHeight;
        
        textElement.style.left = x + 'px';
        textElement.style.top = y + 'px';
        
        document.body.appendChild(textElement);
        
        // Animate and remove
        let opacity = 1;
        let yOffset = 0;
        const animate = () => {
            opacity -= 0.03;
            yOffset -= 2;
            textElement.style.opacity = opacity;
            textElement.style.top = (y + yOffset) + 'px';
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                document.body.removeChild(textElement);
            }
        };
        animate();
    }
    
    spawnCustomer() {
        if (this.customers.length >= 3) return; // Max 3 customers at once
        
        // Create customer
        const customerGeometry = new THREE.CapsuleGeometry(0.4, 1.5);
        const customerColors = [0xFF69B4, 0x00CED1, 0xFFD700, 0x9370DB, 0xFF6347];
        const randomColor = customerColors[Math.floor(Math.random() * customerColors.length)];
        const customerMaterial = new THREE.MeshLambertMaterial({ color: randomColor });
        const customer = new THREE.Mesh(customerGeometry, customerMaterial);
        
        // Random spawn position around the shop
        const angle = Math.random() * Math.PI * 2;
        const radius = 12;
        customer.position.set(
            Math.cos(angle) * radius,
            1,
            Math.sin(angle) * radius
        );
        
        // Add customer hat
        const hatGeometry = new THREE.SphereGeometry(0.3);
        const hatMaterial = new THREE.MeshLambertMaterial({ color: 0x000000 });
        const hat = new THREE.Mesh(hatGeometry, hatMaterial);
        hat.position.set(0, 1, 0);
        customer.add(hat);
        
        customer.castShadow = true;
        customer.targetPosition = { x: 0, z: 0 }; // Target: shop entrance
        customer.moveSpeed = 0.02;
        customer.state = 'walking'; // walking, shopping, leaving
        customer.timer = 0;
        
        this.scene.add(customer);
        this.customers.push(customer);
    }
    
    updateCustomers() {
        this.customers.forEach((customer, index) => {
            customer.timer++;
            
            if (customer.state === 'walking') {
                // Move towards shop
                const dx = customer.targetPosition.x - customer.position.x;
                const dz = customer.targetPosition.z - customer.position.z;
                const distance = Math.sqrt(dx * dx + dz * dz);
                
                if (distance > 0.5) {
                    customer.position.x += (dx / distance) * customer.moveSpeed;
                    customer.position.z += (dz / distance) * customer.moveSpeed;
                    
                    // Rotate to face movement direction
                    customer.rotation.y = Math.atan2(dx, dz);
                } else {
                    customer.state = 'shopping';
                    customer.timer = 0;
                }
            } else if (customer.state === 'shopping') {
                // Shop for a while
                if (customer.timer > 180) { // 3 seconds at 60fps
                    customer.state = 'leaving';
                    customer.targetPosition = {
                        x: customer.position.x + (Math.random() - 0.5) * 20,
                        z: customer.position.z + 15
                    };
                    
                    // Generate purchase
                    const purchase = 20 + Math.random() * 50;
                    this.money += Math.floor(purchase);
                    this.score += Math.floor(purchase);
                    this.createFloatingText(`+${Math.floor(purchase)}zł`, customer.position, 0x00ff00);
                }
            } else if (customer.state === 'leaving') {
                // Move away from shop
                const dx = customer.targetPosition.x - customer.position.x;
                const dz = customer.targetPosition.z - customer.position.z;
                const distance = Math.sqrt(dx * dx + dz * dz);
                
                if (distance > 0.5) {
                    customer.position.x += (dx / distance) * customer.moveSpeed;
                    customer.position.z += (dz / distance) * customer.moveSpeed;
                    customer.rotation.y = Math.atan2(dx, dz);
                } else {
                    // Remove customer
                    this.scene.remove(customer);
                    this.customers.splice(index, 1);
                }
            }
        });
    }
    
    updateUI() {
        document.getElementById('money').textContent = `💰 ${this.money}zł | 📊 ${this.score} pkt`;
    }
    
    updatePlayer() {
        if (this.playerMovement.forward !== 0 || this.playerMovement.right !== 0) {
            const speed = 0.15;
            
            // Move player
            this.player.position.x += this.playerMovement.right * speed;
            this.player.position.z += this.playerMovement.forward * speed;
            
            // Rotate player to face movement direction
            if (this.playerMovement.forward !== 0 || this.playerMovement.right !== 0) {
                const angle = Math.atan2(this.playerMovement.right, this.playerMovement.forward);
                this.player.rotation.y = angle;
            }
            
            // Keep player within bounds
            this.player.position.x = Math.max(-20, Math.min(20, this.player.position.x));
            this.player.position.z = Math.max(-20, Math.min(20, this.player.position.z));
            
            // Update camera to follow player
            this.camera.position.x = this.player.position.x;
            this.camera.position.z = this.player.position.z + 15;
            this.camera.lookAt(this.player.position);
        }
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        this.updatePlayer();
        this.updateCustomers();
        
        // Rotate shop slightly for visual appeal
        if (this.shop) {
            this.shop.rotation.y += 0.005;
        }
        
        this.renderer.render(this.scene, this.camera);
    }
}

// Global functions
function closeShop() {
    document.getElementById('shopPanel').style.display = 'none';
}

// Initialize game when page loads
let game;
window.addEventListener('load', () => {
    game = new Game();
});