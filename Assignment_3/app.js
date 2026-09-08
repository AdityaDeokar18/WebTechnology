const fetchBtn = document.getElementById('fetchBtn');
const userGrid = document.getElementById('userGrid');
const loadingIndicator = document.getElementById('loading');
const errorContainer = document.getElementById('error-message');

fetchBtn.addEventListener('click', loadUserData);

async function loadUserData() {
    userGrid.innerHTML = '';
    errorContainer.style.display = 'none';
    loadingIndicator.style.display = 'block';
    fetchBtn.disabled = true;

    // Simulate network delay locally (Half a second)
    await new Promise(resolve => setTimeout(resolve, 500));

    // Hardcoded fallback data array mimicking the real API payload structure
    const localMockUsers = [
        { name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz", address: { city: "Gwenborough" }, company: { name: "Romaguera-Cromwell" } },
        { name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv", address: { city: "Wisokyburgh" }, company: { name: "Deckow-Crist" } },
        { name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net", address: { city: "McKenziehaven" }, company: { name: "Romaguera-Jacobson" } }
    ];

    loadingIndicator.style.display = 'none';
    fetchBtn.disabled = false;

    // Call the exact same rendering structure
    renderUserProfiles(localMockUsers);
}

function renderUserProfiles(userList) {
    const layoutFragment = document.createDocumentFragment();
    userList.forEach(user => {
        const card = document.createElement('div');
        card.className = 'card';

        const nameHeading = document.createElement('h3');
        nameHeading.textContent = user.name;

        const userNameText = document.createElement('p');
        userNameText.innerHTML = `<strong>Username:</strong> ${user.username}`;

        const locationText = document.createElement('p');
        locationText.innerHTML = `<strong>City:</strong> ${user.address.city}`;

        const companyText = document.createElement('p');
        companyText.innerHTML = `<strong>Company:</strong> ${user.company.name}`;

        const emailLink = document.createElement('a');
        emailLink.className = 'email';
        emailLink.href = `mailto:${user.email}`;
        emailLink.textContent = user.email;

        card.appendChild(nameHeading);
        card.appendChild(userNameText);
        card.appendChild(locationText);
        card.appendChild(companyText);
        card.appendChild(emailLink);
        layoutFragment.appendChild(card);
    });
    userGrid.appendChild(layoutFragment);
}