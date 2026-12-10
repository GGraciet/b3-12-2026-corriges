"use strict";

/**
 * Classe member
 */
class Member {
    
    constructor(name, email) {
        // Validation du nom
        if(!name || String(name).length < 3) {
            throw new Error("Le nom doit comporter minimum 3 caractères.")
        }

        this.name = String(name).trim();
        Object.defineProperty(this, "email", {
            value: Member.normalizeEmail(email),
            writable: false,
            enumerable: false,
            configurable: false
        })
        this.topics = [];
        this.role = "member";
        this.active = true;
    }

    canModerate() {
        return false;
    }

    canManage() {
        return false;
    }

    followTopic(topic) {
        if(this.active === false) {
            throw new Error("Votre compte est désactivé");
        }

        this.topics.push(topic);
    }

    describe() {
        return `Utilisateur : ${this.name} Role: ${this.role}`;
    }

    static normalizeEmail(email) {
        if(typeof email !== "string") {
            throw new Error("L'email doit être une chaine de caractères.");
        }

        const normalizedEmail = email.trim().toLowerCase();

        if(normalizedEmail.length === 0) {
            throw new Error("L'email est vide");
        }

        if(!normalizedEmail.includes("@")) {
            throw new Error("Le format de l'email est invalide");
        }

        return normalizedEmail;
    }
}

/**
 * Classe modérateur
 */
class Moderator extends Member {
    constructor(name, email) {
        super(name, email);
        this.role = "moderator";
    }

    canModerate() {
        return true;
    }

    closeTopicById(id) {
        if(this.active === false) {
            throw new Error("Votre compte est désactivé");
        }

        const topicToUpdate = topics.find((topic) => topic.id === id);
        
        if(!topicToUpdate) {
            throw new Error(`L'id ${id} ne correspond à aucune sujet existant.`)
        }

        if(topicToUpdate.closed === true) {
            throw new Error(`Le sujet (${topicToUpdate.id}) ${topicToUpdate.title} est déjà fermé.`)
        }

        topicToUpdate.closed = true;

        console.log(`✅ Le sujet (${topicToUpdate.id}) ${topicToUpdate.title} a été fermé.`)
    }

    describe() {
        return `${super.describe()}
Permissions :
- Peut fermer des sujets` 
    }
}

/**
 * Classe Admin
 */
class Admin extends Moderator {
    constructor(name, email) {
        super(name, email);
        this.role = "admin";
    }

    canManage() {
        return true;
    }
    
    suspendUser(user) {
        if(this.active === false) {
            throw new Error("Votre compte est désactivé");
        }

        if(user === this) {
            throw new Error("Vous ne pouvez pas désactiver votre propre compte.");
        }

        if(user.active === false) {
            throw new Error(`Le compte ${user.name} est déjà désactivé.`);
        }

        user.active = false;
    }
}

/**
 * Classe Topic
 */
class Topic {
    static nextId = 1;

    constructor(title) {
        this.title = String(title);
        this.id = Topic.nextId;
        this.closed = false;

        Topic.nextId++;
    }
}

// List des sujets
const topics = [
    new Topic("Sujet 1"),
    new Topic("Sujet 2")
];

const sam = new Member("Sam", "s@sgc.com");
const jack = new Moderator("Jack", "j@sgc.com");
const daniel = new Admin("Daniel", "d@sgc.com")

try {
    console.log(jack.describe());
    jack.closeTopicById(1);
    jack.closeTopicById(1);
} catch(e) {
    console.error(`❌ Une erreur s'est produite : ${e.message}`);
}

try {
    daniel.suspendUser(sam);
    console.log("✅ Le compte de Sam a été suspendu");
    console.log(`Statut de sam : ${sam.active}`);
    console.log(`Statut de jack : ${jack.active}`);
    console.log(`Statut de daniel : ${daniel.active}`);

    sam.followTopic(new Topic("Tennis"));
} catch(e) {
    console.error(`❌ Une erreur s'est produite : ${e.message}`);
}

try {
    sam.email = "newsam@sgc.com";
    console.log(`Email de sam : ${sam.email}`);
} catch(e) {
    console.error(`❌ Une erreur s'est produite : ${e.message}`);
}