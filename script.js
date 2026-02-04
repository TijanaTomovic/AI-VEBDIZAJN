


document.addEventListener('DOMContentLoaded', () => {

    const apiUrl = 'https://vebdizajn-4.onrender.com/api/vebdizajn/vestacka-inteligencija';

    const fetchAIResponse = async (message) => {
        console.log("Pozivanje API-ja započeto...");

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                console.error(`Greška: ${response.status} - ${response.statusText}`);
                return `Došlo je do greške: ${response.status}`;
            }

            const data = await response.json();
            const lowerMsg = message.toLowerCase();
            const found = data.find(item => item.name.toLowerCase().includes(lowerMsg));

            if (found) {
                return `${found.name}\n${found.description}\nPrimene: ${found.applications.join(', ')}`;
            } else {
                return "Žao nam je, nemamo informacije o tome.";
            }

        } catch (error) {
            console.error('Greška:', error);
            return 'Došlo je do greške pri obradi zahteva.';
        }
    };

    const sendMessageButton = document.getElementById('sendMessage');
    const chatWindow = document.getElementById('chatWindow');
    const userInput = document.getElementById('userInput');

    if (sendMessageButton) {
        sendMessageButton.addEventListener('click', async function () {
            const userMessage = userInput.value.trim();
            if (userMessage === "") return;

            const userDiv = document.createElement('div');
            userDiv.classList.add('user-message');
            userDiv.textContent = userMessage;
            chatWindow.appendChild(userDiv);

            const aiResponse = await fetchAIResponse(userMessage);
            const aiDiv = document.createElement('div');
            aiDiv.classList.add('ai-message');
            aiDiv.textContent = aiResponse;
            chatWindow.appendChild(aiDiv);

            chatWindow.scrollTop = chatWindow.scrollHeight;
            userInput.value = '';
        });
    }

   
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!emailError || !passwordError) return;

        emailError.style.display = 'none';
        passwordError.style.display = 'none';
        let valid = true;

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // validacija
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            emailError.textContent = 'Email nije ispravan.';
            emailError.style.display = 'block';
            valid = false;
        }

        if (password.length < 4 || !/\d/.test(password)) {
            passwordError.textContent =
                'Lozinka mora imati bar jedan broj i biti duža od 3 karaktera.';
            passwordError.style.display = 'block';
            valid = false;
        }

        if (!valid) return;

        // prijava i hesiranje
        try {
          
            const response = await fetch('users.json');
            const users = await response.json();

            
            const sha = new jsSHA('SHA-256', 'TEXT', { encoding: 'UTF8' });
            sha.update(password);
            const enteredHash = sha.getHash('HEX');

            
            const user = users.find(
                u => u.email === email && u.passwordHash === enteredHash
            );

            if (user) {
                window.location.href = 'uspesnaprijava.html';
            } else {
                passwordError.textContent = 'Email ili lozinka nisu ispravni.';
                passwordError.style.display = 'block';
            }

        } catch (err) {
            console.error(err);
            passwordError.textContent = 'Greška pri učitavanju korisnika.';
            passwordError.style.display = 'block';
        }
    });
}


    //registr
    const regForm = document.getElementById('registracijaForm');
    if (regForm) {
        const imePrezimeInput = document.getElementById('imePrezime');
        const emailInput = document.getElementById('email');
        const lozinkaInput = document.getElementById('lozinka');
        const potvrdaInput = document.getElementById('potvrdaLozinka');

        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!imePrezimeInput || !emailInput || !lozinkaInput || !potvrdaInput) return;

            
            const errorDivs = regForm.querySelectorAll('.error');
            errorDivs.forEach(err => err.style.display = 'none');
            let valid = true;

            
            const imePrezimeValue = imePrezimeInput.value.trim();
            const imeRegex = /^[A-ZŠĐČĆŽ][a-zšđčćž]+(\s[A-ZŠĐČĆŽ][a-zšđčćž]+)*$/;
            if (imePrezimeValue.length < 3 || !imeRegex.test(imePrezimeValue)) {
                errorDivs[0].textContent = 'Unesite ime i prezime, svaka reč počinje velikim slovom';
                errorDivs[0].style.display = 'block';
                valid = false;
            }

            
            const emailValue = emailInput.value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailValue)) {
                errorDivs[1].textContent = 'Email nije ispravno unet';
                errorDivs[1].style.display = 'block';
                valid = false;
            }

            
            const loz = lozinkaInput.value.trim();
            if (!/^(?=.*\d).{4,}$/.test(loz)) {
                errorDivs[2].textContent = 'Lozinka mora imati bar jedan broj i bar 4 karaktera';
                errorDivs[2].style.display = 'block';
                valid = false;
            }

        
            if (potvrdaInput.value.trim() !== loz) {
                errorDivs[3].textContent = 'Lozinke se ne poklapaju';
                errorDivs[3].style.display = 'block';
                valid = false;
            }

            if (!valid) return;

            
            const hashObj = new jsSHA("SHA-256", "TEXT", { encoding: "UTF8" });
            hashObj.update(loz);
            const hashedPassword = hashObj.getHash("HEX");

            let users = JSON.parse(localStorage.getItem('users')) || [];

            if (users.some(u => u.email === emailValue)) {
                errorDivs[1].textContent = 'Korisnik sa ovim email-om već postoji.';
                errorDivs[1].style.display = 'block';
                return;
            }

            users.push({
                id: Date.now(),
                name: imePrezimeValue,
                email: emailValue,
                passwordHash: hashedPassword
            });

            localStorage.setItem('users', JSON.stringify(users));
            alert('Uspešno ste registrovani!');
            window.location.href = 'uspesnaregistracija.html';
        });
    }

});



//prevod 
const translations = {
    sr: {
        "main-title": "AI SVET",

        "nav-home": "Početna",
        "nav-uses": "Primene AI",
        "nav-news": "Novosti",
        "nav-chat": "Chat sa AI",
        "nav-contact": "Kontakt",
        "nav-about": "O nama",
        "nav-login": "Prijavite se",
         "contact-title": "Kontaktirajte nas",
        "contact-name": "Ime i Prezime",
        "contact-name-help": "Morate uneti ime i prezime.",
        "contact-name-error": "Ime i prezime nisu ispravno uneti.",
        "contact-email": "Email",
        "contact-email-help": "Morate uneti validnu email adresu.",
        "contact-email-error": "Email nije ispravno unet.",
        "contact-message": "Poruka",
        "contact-message-help": "Morate uneti poruku.",
        "contact-message-error": "Poruka nije ispravno uneta.",
        "contact-submit": "Pošaljite",
        "login-title": "Prijavite se",
        "login-email": "Email",
        "login-email-placeholder": "Unesite email adresu",
        "login-password": "Lozinka",
        "login-password-placeholder": "Unesite lozinku",
        "login-submit": "Prijavite se",
        "login-register": "Nemate nalog?",
        "login-register-link": "Registrujte se",
        "login-contact": "Ako imate problema sa prijavom,",
        "login-contact-link": "kontaktirajte nas",
        "login-info": "Popunite sledeća polja kako biste se prijavili za našu uslugu. Ako imate bilo kakvih pitanja, slobodno nas kontaktirajte.",
        "login-email-error": "Unesite validnu email adresu.",
        "login-password-error": "Lozinka je obavezna.",
        "primene-title": "Primene veštačke inteligencije",
        "primene-description": "Ovo su neke od najpoznatijih primera primene AI u različitim industrijama.",
         "success-title": "Uspešno ste se registrovali!",
        "success-msg": "Hvala što ste se registrovali na naš sajt.",
        "btn-login": "Prijavite se",

        
        "transport-naslov": "Transport i veštačka inteligencija",
       "transport-opis": "AI se koristi u transportnoj industriji za optimizaciju saobraćaja, automatsko upravljanje vozilima, analizu podataka o putovanjima i predviđanje saobraćajnih nesreća, pogledajte link.",
    
    "transport-primene-naslov": "Primene AI u transportu",
    "transport-autonomna-vozila": "Autonomna vozila - AI omogućava vozilima da se kreću bez ljudskog upravljanja, koristeći senzore i algoritme za detekciju prepreka i donošenje odluka.",
    "transport-optimizacija-saobracaja": "Optimizacija saobraćaja - AI analizira saobraćajne podatke i optimizuje signalizaciju i rute kako bi smanjio gužve i čekanja na semaforima.",
    "transport-predvidjanje-nesreca": "Predviđanje nesreća - AI koristi podatke o saobraćaju i vremenskim uslovima kako bi predvideo potencijalne nesreće i upozorio vozače.",

    "transport-linkovi-naslov": "Linkovi sa dodatnim informacijama",
    "transport-link1": "How AI is Driving Innovation in the Transportation Industry",
    "transport-link2": "How AI is Shaping the Future of Transportation",
    "transport-link3": "How AI is Reshaping the Automotive and Transportation Sector",
     "transport-naslov": "Transport i veštačka inteligencija",
        "transport-opis": "AI se koristi u transportnoj industriji za optimizaciju saobraćaja, automatsko upravljanje vozilima, analizu podataka o putovanjima i predviđanje saobraćajnih nesreća.",
        "transport-primene-naslov": "Primene AI u transportu",
        "transport-autonomna-vozila": "Autonomna vozila - AI omogućava vozilima da se kreću bez ljudskog upravljanja, koristeći senzore i algoritme za detekciju prepreka i donošenje odluka.",
        "transport-optimizacija-saobracaja": "Optimizacija saobraćaja - AI analizira saobraćajne podatke i optimizuje signalizaciju i rute kako bi smanjio gužve i čekanja na semaforima.",
        "transport-predvidjanje-nesreca": "Predviđanje nesreća - AI koristi podatke o saobraćaju i vremenskim uslovima kako bi predvideo potencijalne nesreće i upozorio vozače.",
        "transport-linkovi-naslov": "Linkovi sa dodatnim informacijama",
        "transport-link1": "Kako AI pokreće inovacije u transportu - Forbes",
        "transport-link2": "Kako AI oblikuje budućnost transporta - TechRadar",
        "transport-link3": "Kako AI menja automobilski i transportni sektor - Automotive World",

        
        "medicina-title": "Medicina",
        "medicina-description": "AI se koristi u medicini za dijagnostiku, analizu slika, personalizovane tretmane i mnoge druge oblasti.",
        "medicina-img-alt": "Medicina AI",
        "medicina-details": "Vidi detalje",
          "poljoprivreda-naslov": "Poljoprivreda i veštačka inteligencija",
        "poljoprivreda-opis": "AI se koristi u poljoprivredi kako bi poboljšao procese proizvodnje, identifikovao bolesti biljaka, analizirao podatke o vremenskim prilikama i optimizovao zalivanje i upotrebu pesticida.",
        "poljoprivreda-primene-naslov": "Primene AI u poljoprivredi",
         "poljoprivreda-vremenski-uslovi": "Predviđanje vremenskih uslova - AI analizira vremenske podatke i pomaže farmerima da predviđaju vremenske uslove koji mogu uticati na useve.",
        "poljoprivreda-detekcija-bolesti": "Detekcija bolesti biljaka - AI se koristi za prepoznavanje bolesti i štetočina na osnovu slika biljaka i uzoraka.",
        "poljoprivreda-optimizacija-resursa": "Optimizacija upotrebe resursa - AI pomaže u optimizaciji korišćenja vode i pesticida kako bi se smanjili troškovi i uticaj na životnu sredinu."
    ,
        "poljoprivreda-linkovi-naslov": "Linkovi sa dodatnim informacijama",


        "poljoprivreda-title": "Poljoprivreda",
        "poljoprivreda-description": "AI se koristi za optimizaciju proizvodnje, prepoznavanje bolesti biljaka i predviđanje vremenskih uslova.",
        "poljoprivreda-img-alt": "Poljoprivreda AI",
        "poljoprivreda-details": "Vidi detalje",
        "medicine-ai-title": "Medicina i veštačka inteligencija",
        "medicine-ai-intro": "Veštačka inteligencija (AI) se koristi u medicini za poboljšanje dijagnostike, tretmana i predviđanja bolesti. U poslednjih nekoliko godina, AI je postao ključni alat za unapređenje zdravstvene zaštite kroz automatizaciju i analizu podataka.",
        "medicine-ai-applications": "Primene AI u medicini",
         "medicine-ai-diagnosis": "Dijagnostika bolesti - AI pomaže lekarima u prepoznavanju bolesti analizom medicinskih slika, kao što su rendgenske snimke, CT i MRI skeneri.",
        "medicine-ai-personalized-treatment": "Personalizovani tretmani - AI omogućava personalizovane medicinske tretmane, analizirajući podatke o pacijentima i preporučujući najefikasniji tretman za svaku osobu.",
        "medicine-ai-robotic-surgery": "Robotska hirurgija - AI se koristi za razvoj robotskih sistema koji omogućavaju preciznije i manje invazivne hirurške zahvate.",
        "medicine-ai-links-title": "Linkovi sa dodatnim informacijama",
        "medicine-link-ibm": "IBM Watson Health",
        "medicine-link-nature": "AI u medicini: pregled",
        "medicine-link-forbes": "AI u zdravstvu: šta može i šta ne može",
        "uspeh-poruke-naslov": "Vaša poruka je uspešno poslata!",
        "uspeh-poruke-tekst": "Hvala što ste nas kontaktirali. Odgovorićemo vam u najkraćem mogućem roku.",
        "vrati-se-na-kontakt-stranicu": "Vrati se na Kontakt stranicu",

        "transport-title": "Transport",
        "transport-description": "AI pomaže u optimizaciji ruta, autonomnim vozilima i analizi saobraćajnih podataka.",
        "transport-img-alt": "Transport AI",
        "transport-details": "Vidi detalje",
        "novosti-vestacka-inteligencija": "Novosti i istraživanja o veštačkoj inteligenciji",
         
        "title": "Poruka Poslata",
        "logo-alt": "Logo",
        "main-title": "AI SVET",
        "nav-home": "Početna",
        "nav-uses": "Primene AI",
        "nav-news": "Novosti",
        "nav-chat": "Chat sa AI",
        "nav-contact": "Kontakt",
        "nav-about": "O nama",
        "nav-login": "Prijavite se",
        "btn-en": "EN",
        "btn-sr": "SR",
        "prijavljeni-ste-title": "Prijavljeni ste!",
        "footer-text": "© AI Svet, Sva prava zadržana, 2026",

        "ai-transport-naslov": "Kako AI pokreće inovacije u transportnoj industriji",
        "ai-transport-opis": "AI u transportu menja način na koji putujemo, kako se upravlja saobraćajem i kako se koriste autonomna vozila.",

        "ai-healthcare-naslov": "Kako AI transformiše zdravstvenu zaštitu",
        "ai-healthcare-opis": "AI se koristi za poboljšanje dijagnoza, personalizovanu medicinu i unapređenje operacija.",

        "ai-education-naslov": "AI u obrazovanju: Učenje budućnosti",
        "ai-education-opis": "AI pomaže u personalizaciji učenju, analizi podataka o učenju i optimizaciji nastave.",

        "ai-robotics-naslov": "Kako AI revolucionizuje robotiku",
        "ai-robotics-opis": "AI omogućava robotima da postanu inteligentniji, efikasniji i sposobniji da rešavaju složene zadatke.",
       

        "welcome-title": "Dobrodošli u AI Svet",
        "welcome-message": "Veštačka inteligencija (AI) je tehnologija koja omogućava mašinama da uče, razumeju i donose odluke na temelju podataka.",
        "footer-text": "© AI Svet, Sva prava zadržana, 2026",
        "chat-placeholder": "Unesite poruku...",
        "chat-send": "Pošaljite",
        "o-nama-naslov": "O nama",
        "o-nama-prva-paragraf": "Naša kompanija nastala je sa idejom da tehnologiju približimo svima...",
        "o-nama-drugi-paragraf": "Verujemo da tehnologija treba da služi ljudima...",
        "o-nama-treci-paragraf": "Naša misija je stvaranje sveta u kojem veštačka inteligencija doprinosi...",
        "o-nama-cetvrti-paragraf": "Budućnost je sada, a mi smo tu da je zajedno oblikujemo!",
        "footer-text": "© AI Svet, Sva prava zadržana, 2026",
        "registracija-title": "Registracija",
    "registracija-imePrezime": "Ime i Prezime",
    "registracija-imePrezime-placeholder": "Unesite ime i prezime",
    "registracija-email": "Email",
    "registracija-email-placeholder": "Unesite email adresu",
    "registracija-lozinka": "Lozinka",
    "registracija-lozinka-placeholder": "Unesite lozinku",
    "registracija-potvrdaLozinka": "Potvrdite lozinku",
    "registracija-potvrdaLozinka-placeholder": "Potvrdite lozinku",
    "registracija-submit": "Registrujte se",
    },

    en: {
        "main-title": "AI WORLD",

        "nav-home": "Home",
        "nav-uses": "AI Applications",
        "nav-news": "News",
        "nav-chat": "Chat with AI",
        "nav-contact": "Contact",
        "nav-about": "About Us",
        "nav-login": "Login",
          "success-title": "You have successfully registered!",
        "success-msg": "Thank you for registering on our website.",
        "btn-login": "Login",
         "contact-title": "Contact Us",
        "contact-name": "Full Name",
        "contact-name-help": "You must enter your full name.",
        "contact-name-error": "Name is not entered correctly.",
        "contact-email": "Email",
        "contact-email-help": "You must enter a valid email address.",
        "contact-email-error": "Email is not entered correctly.",
        "contact-message": "Message",
        "contact-message-help": "You must enter a message.",
        "contact-message-error": "Message is not entered correctly.",
        "contact-submit": "Send",
         "login-title": "Login",
        "login-email": "Email",
        "login-email-placeholder": "Enter your email address",
        "login-password": "Password",
        "login-password-placeholder": "Enter your password",
        "login-submit": "Login",
        "login-register": "Don't have an account?",
        "login-register-link": "Register",
        "login-contact": "If you have trouble logging in,",
        "login-contact-link": "contact us",
        "login-info": "Fill in the fields below to log in to our service. If you have any questions, feel free to contact us.",
        "login-email-error": "Enter a valid email address.",
        "login-password-error": "Password is required.",
         "primene-title": "Applications of Artificial Intelligence",
        "primene-description": "Here are some of the most well-known examples of AI applications in different industries.",
         "title": "Message Sent",
        "logo-alt": "Logo",
        "main-title": "AI WORLD",
        "nav-home": "Home",
        "nav-uses": "AI Applications",
        "nav-news": "News",
        "nav-chat": "Chat with AI",
        "nav-contact": "Contact",
        "nav-about": "About Us",
        "nav-login": "Login",
        "btn-en": "EN",
        "btn-sr": "SR",
        "prijavljeni-ste-title": "You are logged in!",
        "footer-text": "© AI World, All rights reserved, 2026",

        "medicina-title": "Medicine",
        "medicina-description": "AI is used in medicine for diagnostics, image analysis, personalized treatments, and many other areas.",
        "medicina-img-alt": "Medicine AI",
        "medicina-details": "See details",
        "medicine-ai-title": "Medicine and Artificial Intelligence",
        "medicine-ai-intro": "Artificial Intelligence (AI) is used in medicine to improve diagnostics, treatments, and disease predictions. In recent years, AI has become a key tool in enhancing healthcare through automation and data analysis.",
        "medicine-ai-applications": "Applications of AI in Medicine",
         "medicine-ai-diagnosis": "Disease Diagnosis - AI helps doctors recognize diseases by analyzing medical images such as X-rays, CT and MRI scans.",
        "medicine-ai-personalized-treatment": "Personalized Treatments - AI enables personalized medical treatments by analyzing patient data and recommending the most effective treatment for each person.",
        "medicine-ai-robotic-surgery": "Robotic Surgery - AI is used to develop robotic systems that allow more precise and less invasive surgical procedures.",
        "medicine-ai-links-title": "Links with Additional Information",
        "medicine-link-ibm": "IBM Watson Health",
        "medicine-link-nature": "AI in Medicine: A review",
        "medicine-link-forbes": "AI in Healthcare: What It Can and Cannot Do",

        "poljoprivreda-title": "Agriculture",
        "poljoprivreda-description": "AI is used for optimizing production, recognizing plant diseases, and predicting weather conditions.",
        "poljoprivreda-img-alt": "Agriculture AI",
        "poljoprivreda-details": "See details",
         "poljoprivreda-naslov": "Agriculture and Artificial Intelligence",
        "poljoprivreda-opis": "AI is used in agriculture to improve production processes, identify plant diseases, analyze weather data, and optimize irrigation and pesticide use.",
        "poljoprivreda-primene-naslov": "Applications of AI in Agriculture",
       "poljoprivreda-vremenski-uslovi": "Weather Forecasting - AI analyzes weather data and helps farmers predict conditions that may affect crops.",
        "poljoprivreda-detekcija-bolesti": "Plant Disease Detection - AI is used to recognize diseases and pests based on plant images and samples.",
        "poljoprivreda-optimizacija-resursa": "Resource Usage Optimization - AI helps optimize water and pesticide use to reduce costs and environmental impact.",
        "poljoprivreda-linkovi-naslov": "Links for More Information",


        "transport-title": "Transport",
        "transport-description": "AI helps in route optimization, autonomous vehicles, and traffic data analysis, ckeck the link below.",
        "transport-img-alt": "Transport AI",
        "transport-details": "See details",
         "novosti-vestacka-inteligencija": "AI News and Research",
         
    "transport-naslov": "Transport and Artificial Intelligence",
    "transport-opis": "AI is used in the transport industry to optimize traffic, automate vehicle control, analyze travel data, and predict traffic accidents.",
    
    "transport-primene-naslov": "Applications of AI in Transport",
    "transport-autonomna-vozila": "Autonomous Vehicles - AI enables vehicles to move without human control, using sensors and algorithms to detect obstacles and make decisions.",
    "transport-optimizacija-saobracaja": "Traffic Optimization - AI analyzes traffic data and optimizes signals and routes to reduce congestion and waiting times at traffic lights.",
    "transport-predvidjanje-nesreca": "Accident Prediction - AI uses traffic and weather data to predict potential accidents and warn drivers.",

    "transport-linkovi-naslov": "Links with additional information",
    "transport-link1": "How AI is Driving Innovation in the Transportation Industry",
    "transport-link2": "How AI is Shaping the Future of Transportation",
    "transport-link3": "How AI is Reshaping the Automotive and Transportation Sector",
    "transport-naslov": "Transport and Artificial Intelligence",
        "transport-opis": "AI is used in the transport industry to optimize traffic, enable autonomous vehicles, analyze travel data, and predict accidents.",
        "transport-primene-naslov": "Applications of AI in Transport",
        "transport-autonomna-vozila": "Autonomous Vehicles - AI enables vehicles to operate without human control, using sensors and algorithms to detect obstacles and make decisions.",
        "transport-optimizacija-saobracaja": "Traffic Optimization - AI analyzes traffic data and optimizes signals and routes to reduce congestion and waiting times at traffic lights.",
        "transport-predvidjanje-nesreca": "Accident Prediction - AI uses traffic and weather data to forecast potential accidents and alert drivers.",
        "transport-linkovi-naslov": "Links with additional information",
        "transport-link1": "How AI is Driving Innovation in Transportation - Forbes",
        "transport-link2": "How AI is Shaping the Future of Transportation - TechRadar",
        "transport-link3": "How AI is Reshaping Automotive Transportation - Automotive World",

        "ai-transport-naslov": "How AI Drives Innovation in the Transportation Industry",
        "ai-transport-opis": "AI in transportation is changing the way we travel, manage traffic, and use autonomous vehicles.",

        "ai-healthcare-naslov": "How AI is Transforming Healthcare",
        "ai-healthcare-opis": "AI is used to improve diagnoses, personalized medicine, and enhance surgeries.",

        "ai-education-naslov": "AI in Education: Learning of the Future",
        "ai-education-opis": "AI helps personalize learning, analyze learning data, and optimize teaching.",

        "ai-robotics-naslov": "How AI is Revolutionizing Robotics",
        "ai-robotics-opis": "AI enables robots to become smarter, more efficient, and capable of solving complex tasks.",

        

        "welcome-title": "Welcome to the AI World",
        "welcome-message": "Artificial Intelligence (AI) is a technology that enables machines to learn, understand, and make decisions based on data.",
        "footer-text": "© AI World, All rights reserved, 2026",
        "chat-placeholder": "Enter your message...",
        "chat-send": "Send",
        "uspeh-poruke-naslov": "Your message has been sent successfully!",
        "uspeh-poruke-tekst": "Thank you for contacting us. We will respond as soon as possible.",
        "vrati-se-na-kontakt-stranicu": "Return to Contact Page",
        "o-nama-naslov": "About Us",
        "o-nama-prva-paragraf": "Our company was founded with the idea of bringing technology closer to everyone...",
        "o-nama-drugi-paragraf": "We believe that technology should serve people...",
        "o-nama-treci-paragraf": "Our mission is to create a world where artificial intelligence contributes...",
        "o-nama-cetvrti-paragraf": "The future is now, and we are here to shape it together!",

        "footer-text": "© AI World, All rights reserved, 2026",
        "registracija-title": "Registration",
    "registracija-imePrezime": "Full Name",
    "registracija-imePrezime-placeholder": "Enter your full name",
    "registracija-email": "Email",
    "registracija-email-placeholder": "Enter your email address",
    "registracija-lozinka": "Password",
    "registracija-lozinka-placeholder": "Enter your password",
    "registracija-potvrdaLozinka": "Confirm Password",
    "registracija-potvrdaLozinka-placeholder": "Confirm your password",
    "registracija-submit": "Register",
        
    }
};

function translatePage(lang) {
    document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.getAttribute("data-key");
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });
    document.documentElement.lang = lang;
    localStorage.setItem("language", lang);
}

document.getElementById("enBtn").addEventListener("click", () => translatePage("en"));
document.getElementById("srBtn").addEventListener("click", () => translatePage("sr"));

window.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem("language") || "sr";
    translatePage(savedLang);
});

