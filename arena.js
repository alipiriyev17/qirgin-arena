class Character {
    constructor(name, health, power) {
        this.name = name;
        this.health = health;
        this.power = power;
    }

    get name() {
        return this._name;
    }

    set name(value) {
        if (typeof value !== "string") {
            throw new TypeError("Name must be a string");
        }
        this._name = value;
    }

    get health() {
        return this._health;
    }

    set health(value) {
        if (typeof value !== "number") {
            throw new TypeError("Health must be a number");
        }
        this._health = value;
    }

    get power() {
        return this._power;
    }

    set power(value) {
        if (typeof value !== "number") {
            throw new TypeError("Power must be a number");
        }
        this._power = value;
    }

    describe() {
        return `${this._name} | HP: ${this._health} | Power: ${this._power}`;
    }

    static battle(a, b) {
        let attackA = 0;
        let attackB = 0;

        if (a instanceof Warrior) {
            attackA = a.attack();
        } else if (a instanceof Mage) {
            attackA = a.castSpell();
        }

        if (b instanceof Warrior) {
            attackB = b.attack();
        } else if (b instanceof Mage) {
            attackB = b.castSpell();
        }

        if (attackA > attackB) {
            return `Winner: ${a.name}`;
        } else if (attackB > attackA) {
            return `Winner: ${b.name}`;
        } else {
            return "Draw";
        }
    }

    [Symbol.toPrimitive](hint) {
        if (hint === "number") {
            return this._health;
        }

        if (hint === "string") {
            return this.describe();
        }

        return this.describe();
    }
}

class Warrior extends Character {
    constructor(name, health, power) {
        super(name, health, power);
        this._shield = 0;
    }

    get shield() {
        return this._shield;
    }

    set shield(value) {
        if (typeof value !== "number") {
            throw new TypeError("Shield must be a number");
        }

        this._shield = value;
    }

    attack() {
        return this.power + this.shield / 2;
    }
}

class Mage extends Character {
    constructor(name, health, power) {
        super(name, health, power);
        this._mana = 0;
    }

    get mana() {
        return this._mana;
    }

    set mana(value) {
        if (typeof value !== "number") {
            throw new TypeError("Mana must be a number");
        }

        this._mana = value;
    }

    castSpell() {
        if (this.mana > 0) {
            return this.power * 2;
        }

        return 0;
    }
}

const g = new Mage("Gandalf", 80, 40);
g.mana = 10;

const a = new Warrior("Aragorn", 100, 30);
a.shield = 20;

console.log(Character.battle(g, a));
console.log(`${a}`);
console.log(+g);