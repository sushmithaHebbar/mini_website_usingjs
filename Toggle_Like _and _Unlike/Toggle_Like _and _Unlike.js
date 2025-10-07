// function onClickLikeButton() {
//     document.getElementById('puppyImage').src = 'https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/white-puppy-liked-img.png';
//     document.getElementById('likeIcon').style.color = '#0967d2';
//     document.getElementById('likeButton').style.backgroundColor = '#0967d2';
//     document.getElementById('likeButton').style.color = 'White';
// }

let isLiked = false;

function onClickLikeButton() {
    let puppyImage = document.getElementById("puppyImage");
    let likeIcon = document.getElementById("likeIcon");
    let likeButton = document.getElementById("likeButton");

    if (!isLiked) {
        // ✅ Switch to liked state
        puppyImage.src =
            "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/white-puppy-liked-img.png";
        likeIcon.style.color = "#0967d2";
        likeButton.style.backgroundColor = "#0967d2";
        likeButton.style.color = "white";
        likeButton.textContent = "Liked";
        isLiked = true;
    } else {
        // 🔄 Switch back to unliked state
        puppyImage.src =
            "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/white-puppy-img.png";
        likeIcon.style.color = "gray";
        likeButton.style.backgroundColor = "#e0e0e0";
        likeButton.style.color = "black";
        likeButton.textContent = "Like";
        isLiked = false;
    }
}