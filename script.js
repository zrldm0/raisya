
const photos=[
'https://drive.google.com/file/d/1tegRdXpRrQLjajfOZX3rSWp4WOVfQtHE/view?usp=drive_link',
'https://drive.google.com/uc?export=view&id=FOTO2',
'https://drive.google.com/uc?export=view&id=FOTO3',
'https://drive.google.com/uc?export=view&id=FOTO4',
'https://drive.google.com/uc?export=view&id=FOTO5',
'https://drive.google.com/uc?export=view&id=FOTO6',
'https://drive.google.com/uc?export=view&id=FOTO7',
'https://drive.google.com/uc?export=view&id=FOTO8'
];

const video='https://drive.google.com/uc?export=download&id=VIDEO_ID';

document.getElementById('coverPhoto').src=photos[0];

document.getElementById('p1').src=photos[1];
document.getElementById('p2').src=photos[2];
document.getElementById('p3').src=photos[3];

const collage=document.getElementById('collage');

for(let i=0;i<40;i++){
const img=document.createElement('img');
img.src=photos[i%photos.length];
collage.appendChild(img);
}

document.getElementById('videoSource').src=video;
document.querySelector('video').load();

const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add('show');
}
});
});

document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
