const articlesComments = {1: [], 2: []};

function initStars(starContainer) {
    const stars = starContainer.querySelectorAll('.star');
    let selectedRating = null;
    stars.forEach(star => {
        star.addEventListener('click', () => {
            selectedRating = Number(star.dataset.value);
            stars.forEach(s => s.classList.toggle('selected', Number(s.dataset.value) <= selectedRating));
        });
    });
    return () => selectedRating; 
}

const getRating1 = initStars(document.getElementById('rating1'));
const getRating2 = initStars(document.getElementById('rating2'));

function validateName(name) { if(!name.trim() || name.trim().length<2 || name.trim().length>50) return "Name should be between 2 and 50 characters"; return ""; }
function validateEmail(email) { if(!email) return ""; if(!email.includes("@")) return "Please enter a valid email address"; return ""; }
function validateComment(comment) { if(!comment.trim() || comment.trim().length<10 || comment.trim().length>500) return "Comment should between 10 and 500 characters"; return ""; }

function handleComment(articleId){
    const form = document.getElementById(`commentForm${articleId}`);
    const nameInput = document.getElementById(`name${articleId}`);
    const emailInput = document.getElementById(`email${articleId}`);
    const commentInput = document.getElementById(`commentText${articleId}`);
    const ratingFunc = articleId===1 ? getRating1 : getRating2;

    const nameError = document.getElementById(`nameError${articleId}`);
    const emailError = document.getElementById(`emailError${articleId}`);
    const commentError = document.getElementById(`commentError${articleId}`);

    const totalCommentsEl = document.getElementById(`totalComments${articleId}`);
    const avgRatingEl = document.getElementById(`avgRating${articleId}`);
    const commentsListEl = document.getElementById(`commentsList${articleId}`);

    form.addEventListener('submit', e=>{
        e.preventDefault();

        nameError.textContent = validateName(nameInput.value);
        emailError.textContent = validateEmail(emailInput.value);
        commentError.textContent = validateComment(commentInput.value);

        if(nameError.textContent || emailError.textContent || commentError.textContent) return;

        articlesComments[articleId].push({
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            text: commentInput.value.trim(),
            rating: ratingFunc(),
            time: new Date().toLocaleString()
        });

        nameInput.value=""; emailInput.value=""; commentInput.value="";
        const stars = document.getElementById(`rating${articleId}`).querySelectorAll('.star');
        stars.forEach(s=>s.classList.remove('selected'));

        updateStats(articleId);
        renderComments(articleId);
    });

    function updateStats(articleId){
        const commentsArray = articlesComments[articleId];
        totalCommentsEl.textContent = commentsArray.length;
        const ratings = commentsArray.filter(c=>c.rating).map(c=>c.rating);
        avgRatingEl.textContent = ratings.length ? (ratings.reduce((a,b)=>a+b,0)/ratings.length).toFixed(1) : "N/A";
    }

    function renderComments(articleId){
        const commentsArray = articlesComments[articleId];
        commentsListEl.innerHTML = '';
        commentsArray.slice().reverse().forEach(c=>{
            const div = document.createElement('div');
            div.className='comment-box';
            div.innerHTML = `<strong>${c.name}</strong> (${c.email||"No email"}) — ${c.time}
                             <p>${c.text}</p>
                             ${c.rating ? `<div class="comment-rating">${"★".repeat(c.rating)}${"☆".repeat(5-c.rating)}</div>` : ''}`;
            commentsListEl.appendChild(div);
        });
    }
}

handleComment(1);
handleComment(2);
