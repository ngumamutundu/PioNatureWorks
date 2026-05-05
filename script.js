const fileInput = document.getElementById('fileInput');
const gallery = document.getElementById('gallery');

fileInput.addEventListener('change', () => {
  const files = Array.from(fileInput.files);
  files.forEach(file => {
    const card = document.createElement('div');
    card.className = 'card';

    let mediaElement;
    if (file.type.startsWith('image')) {
      mediaElement = document.createElement('img');
      mediaElement.src = URL.createObjectURL(file);
    } else if (file.type.startsWith('video')) {
      mediaElement = document.createElement('video');
      mediaElement.src = URL.createObjectURL(file);
      mediaElement.controls = true;
    }
    card.appendChild(mediaElement);

    const caption = document.createElement('p');
    caption.textContent = file.name;
    card.appendChild(caption);

    // Download button
    const downloadLink = document.createElement('a');
    downloadLink.href = URL.createObjectURL(file);
    downloadLink.download = file.name;
    downloadLink.textContent = "Download";
    downloadLink.className = "download-btn";
    card.appendChild(downloadLink);

    // Share button
    const shareBtn = document.createElement('button');
    shareBtn.textContent = "Share";
    shareBtn.className = "share-btn";
    shareBtn.onclick = async () => {
      const fileURL = downloadLink.href;
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'Check out my nature capture!',
            text: `Here’s one of my uploads: ${file.name}`,
            url: fileURL
          });
        } catch (err) {
          console.log("Share cancelled or failed:", err);
        }
      } else {
        try {
          await navigator.clipboard.writeText(fileURL);
          alert("Link copied to clipboard! Paste it into social media or messages.");
        } catch (err) {
          alert("Failed to copy link.");
        }
      }
    };
    card.appendChild(shareBtn);

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => {
      gallery.removeChild(card);
    };
    card.appendChild(deleteBtn);

    gallery.appendChild(card);
  });
});
// Navigation button filtering
const headerButtons = document.querySelectorAll('#channel-header button');

headerButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const category = btn.textContent.toLowerCase();
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
      const media = card.querySelector('img, video');
      if (category === 'images' && media.tagName !== 'IMG') {
        card.style.display = 'none';
      } else if (category === 'video' && media.tagName !== 'VIDEO') {
        card.style.display = 'none';
      } else {
        card.style.display = 'block';
      }
    });
  });
});
// Sign-Up form confirmation
const signupForm = document.getElementById('signup-form');
const signupMessage = document.getElementById('signup-message');

signupForm.addEventListener('submit', (e) => {
  e.preventDefault(); // prevent page reload
  signupMessage.style.display = 'block';
  signupForm.reset(); // clear form fields
});


