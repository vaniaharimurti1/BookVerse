async function cariBuku(){
const keyword=document.getElementById('search').value.trim();
if(!keyword){
alert('Masukkan judul buku!');
return;
}
document.getElementById('hasil').innerHTML="<h4 class='text-center'>Loading...</h4>";

try{
const res=await fetch("https://openlibrary.org/search.json?title="+encodeURIComponent(keyword));
const data=await res.json();

if(!data.docs || data.docs.length===0){
document.getElementById('hasil').innerHTML="<h3 class='text-danger text-center'>Buku tidak ditemukan.</h3>";
return;
}

const b=data.docs[0];
const cover=b.cover_i?`https://covers.openlibrary.org/b/id/${b.cover_i}-L.jpg`:"https://via.placeholder.com/250x350?text=No+Cover";

document.getElementById('hasil').innerHTML=`
<div class="row justify-content-center">
<div class="col-md-8">
<div class="card">
<img src="${cover}" class="card-img-top">
<div class="card-body">
<h2>${b.title??'-'}</h2>
<p><b>Penulis :</b> ${(b.author_name||['-']).join(', ')}</p>
<p><b>Tahun Terbit :</b> ${b.first_publish_year??'-'}</p>
<p><b>Penerbit :</b> ${(b.publisher||['-'])[0]}</p>
</div>
</div>
</div>
</div>`;
}catch(e){
console.error(e);
document.getElementById('hasil').innerHTML="<h3 class='text-danger text-center'>Gagal mengambil data API.</h3>";
}
}
