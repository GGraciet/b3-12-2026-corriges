/**
 * Constructeur d'utilisateur
 */
function User(name, email) {
    // Validation du nom
    if(!name || String(name).length < 3) {
        throw new Error("Le nom doit comporter minimum 3 caractères.")
    }

    // Validation de l'email
    if(!String(email).includes("@")) {
        throw new Error("L'email ne contient pas @.")
    }

    this.name = String(name).trim();
    this.email = String(email).toLowerCase().trim();
    this.topics = [];
}

// Assignation du prototype correspondant au constructeur
User.prototype = {
    role: "member"
}

// Instanciation des utilisateurs
const sam = new User("Sam", "sam@sgc.gov");
const jack = new User("Jack", "jack@sgc.gov");
const daniel = new User("Daniel", "daniel@sgc.gov");

// Vérifications de l'étape 1
console.log("-------- Vérifications étape 1 --------");
[sam, jack, daniel].forEach((user) => {
    console.log(`Vérification du prototype pour ${user.name} : ${Object.getPrototypeOf(user) === User.prototype ? "✅" : "❌"}`);
})
console.log("---------------------------------------");

// Vérifications de l'étape 2
console.log("-------- Vérifications étape 2 --------");
const sam2 = new User(" Sam ", " SaM@SGC.CoM");
console.log(`Vérification de la normalisation : ${sam2.name} ${sam2.email}`);
try {
    const jack2 = new User("", "");
} catch(error) {
    console.log(`Vérification de la validation du nom, l'erreur suivante s'est produite : ${error.message}`);
}
try {
    const daniel2 = new User("Daniel", "danielsgc.com");
} catch(error) {
    console.log(`Vérification de la validation de l'email, l'erreur suivante s'est produite : ${error.message}`);
}
console.log("---------------------------------------");


// Assignation de propriétés "role" propres
jack.role = "moderator";
daniel.role = "admin";

// Vérifications de l'étape 3
console.log("-------- Vérifications étape 3 --------");
[sam, jack, daniel].forEach((user) => {
    console.log(`Vérification du role de ${user.name} : ${user.role}`);
})
console.log("---------------------------------------");

// Assignation des nouvelles méthodes à User.prototype
User.prototype.canModerate = function() {
    return this.role === "moderator" || this.role === "admin";
}

User.prototype.canManage = function() {
    return this.role === "admin";
}

User.prototype.followTopic = function(topic) {
    const normalizedTopic = String(topic).toLowerCase().trim();
    this.topics.push(normalizedTopic);
}

User.prototype.describe = function() {
    return `Utilisateur : ${this.name} Role: ${this.role}`;
}

// Vérifications de l'étape 4
console.log("-------- Vérifications étape 4 --------");
[sam, jack, daniel].forEach((user) => {
    console.log(user.describe());
    console.log(`Can moderate: ${user.canModerate() ? "✅" : "❌"}`);
    console.log(`Can manage: ${user.canManage() ? "✅" : "❌"}`);
    user.followTopic("JavaScript");
    user.followTopic("Node.js");
    console.log(`Topics: ${user.topics.join(", ")}`);
    console.log('--------------------')
})
console.log("---------------------------------------");
