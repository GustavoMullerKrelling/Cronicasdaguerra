'use client';
import {useEffect,useMemo,useState} from 'react';

function coverCandidates(book){
  const items=[];
  const push=(url,label,link)=>{if(url&&!items.some(x=>x.url===url))items.push({url,label,link})};
  for(const source of book.coverSources||[]) push(source.url,source.label,source.link);
  if(book.coverUrl) push(book.coverUrl,book.coverCredit||'Capa de referência',book.info);
  if(book.isbn&&/^\d{13}$/.test(String(book.isbn))&&[...String(book.isbn)].reduce((sum,d,i)=>sum+Number(d)*(i%2?3:1),0)%10===0){
    push(`https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg?default=false`,'Open Library',book.info);
    push(`https://books.google.com/books/content?vid=ISBN${book.isbn}&printsec=frontcover&img=1&zoom=1&source=gbs_api`,'Google Books',book.info);
  }
  if(book.editionId&&/^OL\d+M$/.test(book.editionId)){
    push(`https://covers.openlibrary.org/b/olid/${book.editionId}-L.jpg?default=false`,'Open Library',`https://openlibrary.org/books/${book.editionId}`);

  }
  return items;
}

export default function BookCover({book,locale}){
  const sources=useMemo(()=>coverCandidates(book),[book]);
  const [index,setIndex]=useState(0);
  useEffect(()=>setIndex(0),[book?.editionId,book?.isbn,book?.pt?.title,book?.en?.title]);
  const source=sources[index];
  const fail=()=>setIndex(i=>i+1);
  return <figure className="real-cover">{source?
    <>
      <img loading="lazy" src={source.url} alt={book[locale].title} onLoad={e=>{if(e.currentTarget.naturalWidth<20||e.currentTarget.naturalHeight<20)fail()}} onError={fail}/>
      <figcaption><a href={source.link||book.info||'#'} target="_blank" rel="noopener noreferrer">{source.label||'Capa de referência'}</a></figcaption>
    </>
    :<div className="cover-fallback"><div className="cover-fallback-inner"><small>{locale==='pt'?'Ficha bibliográfica · capa não disponível':'Bibliographic card · cover unavailable'}</small><small>{book.war==='ww1'?(locale==='pt'?'Primeira Guerra Mundial':'First World War'):(locale==='pt'?'Segunda Guerra Mundial':'Second World War')}</small><strong>{book[locale].title}</strong><span>{book.author}</span></div></div>}
  </figure>;
}
