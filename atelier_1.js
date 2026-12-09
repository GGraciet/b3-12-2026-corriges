// Tableau participants original
const guests = [
  { id: 1, name: "Alice", age: "28", status: "confirmee", preferences: { meal: "vegetarien" }, newsletter: 1 },
  { id: 2, name: "Bilal", age: "34", status: "attente", newsletter: 0 },
  { id: 3, name: "Chloe", age: "", status: "confirmee", preferences: { meal: "standard" }, newsletter: 0 },
];

/**
 * Formatte textuellement un participant
 * 
 * Cette fonction prend un participant en argument et retourne une chaîne de caractères formatée avec ses informations.
 */
function formatGuest({name, age, status, preferences}) {
    return `Nom: ${name}, Age: ${age}, Statut: ${status}, Preference: ${preferences?.meal ?? "Aucune préférence"}`;
}

// Vérifications de l'étape 1
console.log("-------- Vérifications étape 1 --------");
guests.forEach((user) => {
    console.log(formatGuest(user));
})
console.log("---------------------------------------");

/**
 * Normalisation d'un participant
 * 
 * Cette fonction accepte un objet participant en argument et retourne sa version normalisée
 */
function normalizeGuest({id, name, age, status, preferences, newsletter}) {
    // Le paramètre age est converti en nombre entier ou NaN si non valide
    const normalizedAge = parseInt(age);

    // Le paramètre status est converti en majuscules
    const normalizedStatus = String(status).toUpperCase();


    return {
        id,
        name: name.trim(),

        // Si l'âge normalisé est NaN, on assigne null
        age: isNaN(normalizedAge) ? null : normalizedAge,

        // Le statut normalisé doit être une des valeurs autorisées
        // Si ce n'est pas le cas, on le remplace par "ATTENTE"
        status: ["CONFIRMEE", "ATTENTE"].includes(normalizedStatus) ? normalizedStatus : "ATTENTE",

        // Si les préférences ne sont pas définies, on assigne un objet par défaut
        preferences: preferences ?? { meal: "standard" },

        // Le paramètre newsletter est converti en booléen
        // On utilise la double négation pour convertir en booléen en inversant la valeur initiale
        // puis en l'inversant à nouveau
        // Une alternative était Boolean(newsletter)
        newsletter: !!newsletter
    };
}

// Création du tableau de participants normalisés
const normalizedGuests = guests.map(normalizeGuest);

// Vérifications de l'étape 2
console.log("-------- Vérifications étape 2 --------");
normalizedGuests.forEach((user) => {
    console.log(user);
});
console.log("---------------------------------------");

/**
 * Mise à jour du statut d'un participant d'une liste fournie par son id
 * 
 * Cette fonction accepte en argument :
 * - la liste des participants,
 * - l'id du participant à mettre à jour,
 * - le nouveau statut à appliquer,
 *
 * Elle retourne la liste des participants mise à jour.
 */
function updateGuestStatus(guests, id, newStatus) {
    // On utilise ici la méthode .map() pour itérer sur tous les objets participants
    // et retourner un nouvel Array mis à jour
    return guests.map((guest) => {
        // Si l'id du participant correspond à celui à mettre à jour
        if (guest.id === id) {
            // On retourne une nouvelle copie de l'objet participant avec le statut mis à jour
            return { ...guest, status: newStatus.toUpperCase() };
        }

        // Sinon, on retourne le participant tel quel
        return guest;
    });
}

// Vérification de l'étape 3
console.log("-------- Vérifications étape 3 --------");
const updatedGuests = updateGuestStatus(normalizedGuests, 1, "attente");
console.log(updatedGuests);
console.log(updatedGuests === normalizedGuests ? "La référence du tableau retourné est différente de l'original" : "La référence du tableau retourné est la même que l'original");
console.log("---------------------------------------");

/**
 * Fonction d'ordre supérieur retournant une fonction d'inscription d'un participant
 * 
 * Cette fonction accepte en argument une capacité maximale de participants et un
 * tableau initial de participants.
 * 
 * Elle retourne une fonction permettant d'inscrire un nouveau participant dans la liste, 
 * en respectant la capacité maximale. La fonction ainsi créée retournera la liste 
 * des participants mise à jour.
 */
function createRegistrationHandler(capacity, initialList) {
    return function registerGuest(newGuest) {
        // On vérifie si la capacité maximale est atteinte
        if (initialList.length >= capacity) {
            console.error("Capacité maximale atteinte. Impossible d'inscrire le participant.");
            return initialList;
        }

        // On ajoute le nouveau participant à la liste
        return [...initialList, normalizeGuest(newGuest)];
    };
}

// Vérification de l'étape 4
console.log("-------- Vérifications étape 4 --------");

console.log("-- Liste 1 (Liste des tests précédents) --");
const registerGuest1 = createRegistrationHandler(4, normalizedGuests);
const newGuest1 = { id: 4, name: "Jack", email: "jack@example.com", newsletter: true };
const updatedList1 = registerGuest1(newGuest1);
console.log(updatedList1);

console.log("-- Liste 2 (Nouvelle liste) --");
const registerGuest2 = createRegistrationHandler(2, []);
const updatedList2 = registerGuest2({ id: 5, name: "Bob", email: "bob@example.com", newsletter: false });
console.log(updatedList2);


console.log("-- Liste 3 (Capacité maximale atteinte) --");
const registerGuest3 = createRegistrationHandler(0, []);
const updatedList3 = registerGuest3({ id: 6, name: "Charlie", email: "charlie@example.com", newsletter: true });
console.log(updatedList3);

console.log("---------------------------------------");

// Liste des participants confirmés
const confirmedGuests = normalizedGuests.filter(guest => guest.status === "CONFIRMEE");

// Premier participant en attente
const firstPendingGuest = normalizedGuests.find(guest => guest.status === "ATTENTE");

// Nombre de participants confirmés
const confirmedGuestsCount = normalizedGuests.reduce((count, guest) => guest.status === "CONFIRMEE" ? count + 1 : count, 0);
    
// Au moins une personne en attente
const hasPendingGuest = normalizedGuests.some(guest => guest.status === "ATTENTE");

// Tous les ages sont renseignés
const allAgesProvided = normalizedGuests.every(guest => typeof guest.age === "number");

// Participants triés par âge croissant
const sortedGuests = normalizedGuests.toSorted((a, b) => Number(a.age) - Number(b.age));

// Vérification de l'étape 5
console.log("-------- Vérifications étape 5 --------");
console.log("Participants confirmés:", confirmedGuests);
console.log("Premier participant en attente:", firstPendingGuest);
console.log("Nombre de participants confirmés:", confirmedGuestsCount);
console.log("Au moins une personne en attente:", hasPendingGuest);
console.log("Tous les âges sont renseignés:", allAgesProvided);
console.log("Participants triés par âge:", sortedGuests);
console.log("---------------------------------------");