// *************OBJET WINDOW*****************

/* window.document.getElementById('gros_titre');
document.getElementById('gros_titre');
 */
//*********METHODE OPEN *******************/

/* var para = document.querySelector('p');
para.addEventListener('click', Fenetre);

function Fenetre(){
    window.open('http://pierre-giraud.com', '_blank', 'width=500', 'height= 300');
}
 */

/* var btn1 = document.getElementById('ouvrir');
var btn2 = document.getElementById('fermer');
var fenetre = '';

btn1.addEventListener('click', Fouvrir);
btn2.addEventListener('click', ffermer);

function Fouvrir(){
    fenetre = window.open('http://pierre-giraud.com', '_blank', 'width=500', 'height= 300')
}

function ffermer(){
    fenetre.close();
} */

// Methode resize to

/* var btn1 = document.getElementById('ouvrir');
var btn2 = document.getElementById('fermer');
var btn3 = document.getElementById('resize');
var fenetre = '';

btn1.addEventListener('click', Fouvrir);
btn2.addEventListener('click', ffermer);
btn3.addEventListener('click', Fresize);

function Fouvrir(){
    fenetre = window.open('http://pierre-giraud.com', '_blank', 'width=500', 'height= 300')
}

function Fresize(){
    fenetre.resizeTo(300,300);
}

function ffermer(){
    fenetre.close();
} */

//********************OBJET SCEEN ************************* */

/* var hauteur = screen.height;
var hauteur_dispo = screen.availHeight;
var resolution = screen.pixelDepth;

var para = document.querySelector('p');

 para.addEventListener('click', info);

function info(){
    alert('la taille de l\'ecran est:' + hauteur +
    '\n l\'ecran disponible est : '+ hauteur_dispo +
    '\n la resolution est: '+ resolution + ' bits/px');
}

// **************     OU    **********************

para.innerHTML = 
'la taille de l\'ecran est:' + hauteur +
    '<br/> hauteur disponible est : '+ hauteur_dispo +
    '<br/> la resolution est: '+ resolution + ' bits/px'; */


//**************lES EXPRESSIONS REGULIERES************

// ------------------LE rEGEX------------
// UNE suite de caracteres qui forment un SCHEMA DE RECHERCHE
// ex si 1'utilisateur a entré les 10 chiffres d'un numero de telephone

var r = /Mame/i; 

// methode des regex: i qui doit etre placé en dehors des caracteres d'encadrement
// i signifie qu'il est pas sensible à la casse --- case insensitive

//**************** RECHERCHE ET EMPLACEMENT ******************** */
// ----------------  LE METHODE MATCH   -----------------------

var para = document.querySelector('p');

var r1 = /engagez/i;
var r2 = /engagez/ig;

var res1 = para.textContent.match(r1);
var res2 = para.textContent.match(r2);

var resultat = document.getElementById('reg');
resultat.innerHTML = 'regex 1 '+ res1 +
'<br/> regex 2 ' + res2;

















        