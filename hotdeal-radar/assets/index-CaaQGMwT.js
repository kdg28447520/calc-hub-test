(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`https://kdg28447520.github.io/calc-hub-test/hotdeal-radar/hotdeals.json`,t=`https://kdg28447520.github.io/calc-hub-test/hotdeal-radar/events.json`,n=6e3,r={stars:`hdr.stars.v2`,watch:`hdr.watch.v2`};function i(e){return`./${e}`}async function a(e){let t=new AbortController,r=setTimeout(()=>t.abort(),n);try{let n=await fetch(e,{signal:t.signal,cache:`no-store`,headers:{Accept:`application/json`}});if(!n.ok)throw Error(`HTTP ${n.status}`);let r=await n.text();return JSON.parse(r)}finally{clearTimeout(r)}}async function o(e,t,n){if(e)try{return{data:await a(`${e}${e.includes(`?`)?`&`:`?`}v=${Date.now()}`),source:`remote`}}catch(e){console.warn(`[hotdeal] ${n} 외부 데이터를 받지 못해 번들 데이터를 씁니다.`,e)}return{data:await a(i(t)),source:`bundled`}}function s(){return o(e,`data/hotdeals.json`,`핫딜`)}function c(){return o(t,`data/events.json`,`경품`)}function l(e){try{let t=JSON.parse(localStorage.getItem(e)??`[]`);return Array.isArray(t)?t.filter(e=>typeof e==`string`):[]}catch{return[]}}function u(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var ee={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};function d(e){return String(e??``).replace(/[&<>"']/g,e=>ee[e]??e)}function f(e){return e.toLocaleString(`ko-KR`)}function p(e){if(!e.at)return null;let t=new Date(e.at);return Number.isNaN(t.getTime())?null:t}var m=()=>new Date;function h(e){let t=p(e);if(!t)return``;let n=m();if(!e.tk){let e=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()===n.getFullYear()?``:`${t.getFullYear()}.`}${e}-${r}`}let r=Math.max(0,Math.floor((n.getTime()-t.getTime())/1e3));return r<60?`방금`:r<3600?`${Math.floor(r/60)}분 전`:r<86400?`${Math.floor(r/3600)}시간 전`:r<604800?`${Math.floor(r/86400)}일 전`:`${String(t.getMonth()+1).padStart(2,`0`)}-${String(t.getDate()).padStart(2,`0`)}`}function g(e){let t=p(e);if(!t)return!1;let n=m();return t.getFullYear()===n.getFullYear()&&t.getMonth()===n.getMonth()&&t.getDate()===n.getDate()}function te(e,t){let n=p(e);if(!n||!e.tk)return!1;let r=m().getTime()-n.getTime();return r>=-36e5&&r<=t*3600*1e3}function _(e){return/무료/.test(e.ship??``)||/무배/.test(e.priceRaw??``)}function v(e){let t=e.priceRaw??``,n=t.match(/(\d{1,2})\s*%\s*[↓할인]/),r=t.match(/\(?\s*([\d,]{4,})\s*원\s*(?:→|->|▶)/),i=e.price===0,a=``;return a=typeof e.price==`number`&&e.price>0?f(e.price):t?t.replace(/\([^)]*\)/g,``).replace(/\s+/g,` `).trim().slice(0,24):`가격 미표기`,{price:a,pct:n?Number(n[1]):null,listPrice:r?r[1]:null,isFree:i}}function ne(e){let t=e.trim(),n=t.replace(/^(?:\[[^\]]{1,14}\]|【[^】]{1,14}】|\([^\)]{1,14}\))\s*/,e=>/원|무료|배송|특가/.test(e)?e:``);return n=n.replace(/\s*\(\s*[\d,]{2,}\s*원?\s*(?:\/\s*[^\)]{0,12})?\)\s*$/,``),n=n.replace(/\s*[\d,]{3,}\s*원\s*(?:\/\s*무료(?:배송)?)?\s*$/,``),n=n.trim(),n.length>=4?n:t}function y(e,t){let n=d(e),r=[...new Set(t.map(e=>e.trim()).filter(Boolean))].sort((e,t)=>t.length-e.length).slice(0,6);for(let e of r){let t=e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`);try{n=n.replace(RegExp(`(${t})`,`gi`),`<mark>$1</mark>`)}catch{}}return n}function re(e){if(!e)return``;let t=e.match(/^\d{4}-(\d{2})-(\d{2})/);return t?`${t[1]}/${t[2]}`:e}function ie(e){return e==null?{text:`상시`,tone:`normal`}:e<=0?{text:`오늘 마감`,tone:`urgent`}:e<=3?{text:`D-${e}`,tone:`urgent`}:e<=7?{text:`D-${e}`,tone:`soon`}:{text:`D-${e}`,tone:`normal`}}var ae=new Set([`ppomppu`,`ppomppu_overseas`,`clien`,`arca`,`damoang`,`dealbada`,`naver_best`,`kurly`]);function oe(e){return e&&ae.has(e)?`src-${e}`:`src-default`}function se(e,t){let n=v(e),r=ne(e.title),i=h(e)||(t.live?`판매중`:``),a=[t.query,...t.hits].filter(Boolean),o=n.price===`가격 미표기`?`<span class="price none">가격 미표기</span>`:typeof e.price==`number`&&e.price>0?`<span class="price">${d(n.price)}<small>원</small></span>`:`<span class="price text">${d(n.price)}</span>`,s=[];typeof e.r==`number`&&e.r>0&&s.push(`추천 <b>${e.r}</b>`),typeof e.c==`number`&&e.c>0&&s.push(`댓글 <b>${e.c}</b>`);let c=[e.mall&&e.mall!==`기타`?d(e.mall):``,t.catLabel,...s],l=e.also?` <b>+${d(e.also)}</b>`:``;return`
    <article class="card${t.hits.length?` is-hit`:``}" data-uid="${d(e.uid)}">
      <div class="card-head">
        <span class="badge ${oe(e.s)}">${d(e.sl??e.s??`기타`)}</span>
        ${t.hits.length?`<span class="badge watch">⭐ ${d(t.hits[0])}</span>`:``}
        ${n.isFree?`<span class="badge free">0원</span>`:``}
        ${i?`<span class="time">${d(i)}</span>`:``}
      </div>
      <h3 class="card-title">${y(r,a)}</h3>
      <div class="price-row">
        ${n.pct?`<span class="pct">-${n.pct}%</span>`:``}
        ${o}
        ${n.listPrice?`<span class="listprice">${d(n.listPrice)}원</span>`:``}
        ${/무료/.test(e.ship??``)?`<span class="badge free">무료배송</span>`:``}
      </div>
      <div class="card-foot">
        <span class="meta">${c.filter(Boolean).join(` · `)}${l}</span>
        <div class="acts">
          <button class="heart${t.starred?` is-on`:``}" data-star="${d(e.uid)}" aria-pressed="${t.starred}" aria-label="찜하기">${t.starred?`❤️`:`🤍`}</button>
          <a class="btn-open" href="${d(e.url)}" data-open="${d(e.url)}" target="_blank" rel="noopener noreferrer">원문 보기 <span class="arr">↗</span></a>
        </div>
      </div>
    </article>`}function ce(e,t){let n=ie(e.dday),r=e.applyUrl||e.url,i=e.prize?y(e.prize,[t.query]):``,a=[];return e.host&&a.push(d(e.host)),e.endDate&&a.push(`~${d(re(e.endDate))}`),`
    <article class="card" data-uid="${d(e.uid)}">
      <div class="card-head">
        <span class="badge src-default">${d(e.sourceLabel??`이벤트`)}</span>
        <span class="badge dday ${n.tone}">${d(n.text)}</span>
        ${e.methodTag?`<span class="badge method">${d(e.methodTag)}</span>`:``}
        ${e.winners?`<span class="time">${d(e.winners)}</span>`:``}
      </div>
      <h3 class="card-title">${y(e.title,[t.query])}</h3>
      ${i?`<p class="prize">🎁 ${i}</p>`:``}
      <div class="card-foot">
        <span class="meta">${a.join(` · `)}</span>
        <div class="acts">
          <a class="btn-open" href="${d(r)}" data-open="${d(r)}" target="_blank" rel="noopener noreferrer">응모하러 가기 <span class="arr">↗</span></a>
        </div>
      </div>
    </article>`}function le(e){return Array.from({length:e}).map(()=>`
      <div class="sk">
        <div class="sk-line top"></div>
        <div class="sk-line title"></div>
        <div class="sk-line title short"></div>
        <div class="sk-line price"></div>
      </div>`).join(``)}function b(e,t){return`
    <div class="empty">
      <div class="emo">🧐</div>
      <p>${d(e)}</p>
      <small>${d(t)}</small>
      <button class="reset" data-reset>필터 초기화</button>
    </div>`}var ue=`modulepreload`,de=function(e,t){return new URL(e,t).href},fe={},x={},S=function(e){return e.pathname.endsWith(`.css`)},pe=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},me=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=de(t,n);let r=s(t),i=S(r);return pe(fe,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?x[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:ue,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete x[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(x[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},C=null,w=null,T=!1;function he(){return typeof window>`u`?!1:!!window.ReactNativeWebView||/tossmini\.com$/.test(window.location.hostname)}async function E(){if(!T&&(T=!0,he()))try{let e=await me(()=>import(`./dist-DFXM4tbl.js`),[],import.meta.url),t=e.Device;t&&typeof t.openURL==`function`?C=t.openURL.bind(t):typeof e.openURL==`function`&&(C=e.openURL);let n=e.generateHapticFeedback;typeof n==`function`&&(w=e=>n({type:e}))}catch(e){console.warn(`[hotdeal] 앱인토스 SDK 를 불러오지 못했어요. 브라우저 방식으로 엽니다.`,e)}}async function ge(e){if(await E(),C)try{await C(e);return}catch(e){console.warn(`[hotdeal] SDK 로 링크를 열지 못해 새 탭으로 엽니다.`,e)}window.open(e,`_blank`,`noopener,noreferrer`)}async function D(){if(await E(),w)try{await w(`tickWeak`)}catch{}}var O={tab:`deal`,cat:`all`,query:``,mall:``,sort:`new`,todayOnly:!1,freeOnly:!1,starOnly:!1,watchOnly:!1,shown:24,evFilter:`all`},k=[],A=[],j=[],M=new Set,N=``,P=!1,F=``,I=l(r.stars),L=l(r.watch),_e=[`생수`,`계란`,`휴지`,`세제`,`사과`,`라면`,`커피`,`에어팟`],R=document.querySelector(`#app`);if(!R)throw Error(`#app 요소가 없어요.`);R.innerHTML=`
  <div class="app">
    <header class="appbar" id="appbar">
      <div class="brandline">
        <div>
          <h1 class="brand"><span class="brand-emoji">🔥</span>핫딜 레이더</h1>
          <span class="brand-updated" id="updated">불러오는 중…</span>
        </div>
        <button class="iconbtn" id="refresh" aria-label="새로고침">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12a9 9 0 1 1-2.64-6.36"></path><path d="M21 3v6h-6"></path>
          </svg>
        </button>
      </div>
      <div class="segment" id="segment" data-active="deal" role="tablist" aria-label="보기 선택">
        <span class="seg-thumb"></span>
        <button class="seg" role="tab" data-tab="deal" aria-selected="true">🔥 핫딜<span class="seg-count" id="cntDeal"></span></button>
        <button class="seg" role="tab" data-tab="event" aria-selected="false">🎁 공짜 경품<span class="seg-count" id="cntEvent"></span></button>
      </div>
    </header>

    <main class="content">
      <label class="search" for="q">
        <svg class="search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path>
        </svg>
        <input id="q" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off"
               placeholder="품목·상품명 검색 (예: 생수, 계란, 에어팟)" />
        <button type="button" class="search-clear" id="qClear" aria-label="검색어 지우기">✕</button>
      </label>

      <div class="chips" id="chips" role="group" aria-label="필터"></div>
      <div class="filterrow" id="filters"></div>

      <section class="watch" id="watch">
        <button class="watch-head" id="watchToggle" aria-expanded="false">
          <span class="star">⭐</span>
          <span>관심 키워드 <b id="wkCount">0</b>개</span>
          <span class="chev">›</span>
        </button>
        <div class="watch-body" id="watchBody" hidden>
          <form class="watch-form" id="watchForm">
            <input id="wkInput" type="text" enterkeyhint="done" autocomplete="off" placeholder="알림 받고 싶은 품목 (예: 생수, 계란)" />
            <button type="submit">추가</button>
          </form>
          <div class="watch-tags" id="wkTags"></div>
          <div class="quick" id="wkQuick"></div>
          <button class="toggle" id="tgWatch" aria-pressed="false" style="margin-top:10px">관심 키워드만 보기</button>
        </div>
      </section>

      <section class="stats" id="stats"></section>
      <div id="banner"></div>

      <div class="listhead">
        <div><span class="n" id="count">0</span><em>건</em> <span id="meta"></span></div>
        <div class="range" id="range"></div>
      </div>

      <div class="list" id="list"></div>
      <div id="below"></div>

      <details class="notice">
        <summary>데이터와 이용 안내 <span class="chev">⌄</span></summary>
        <ul>
          <li>뽐뿌·클리앙·아카라이브·다모앙·딜바다 등 핫딜 게시판과 네이버 베스트·컬리 특가에서 <b>실제로 수집한 글</b>만 보여 줘요.</li>
          <li>쇼핑몰·가격·배송비는 제목 표기에서 뽑아낸 값이라 원문과 다를 수 있어요. 결제 전 원문에서 확인해 주세요.</li>
          <li>경품 탭은 이벤트 코리아·이벤트하우스·혜택마당의 <b>진행 중 이벤트</b>예요. 응모 조건과 기간은 주최 측 안내가 우선이에요.</li>
          <li>찜과 관심 키워드는 이 기기의 저장 공간에만 남고 어디로도 보내지 않아요.</li>
        </ul>
      </details>

      <div class="foot" id="foot"></div>
    </main>
    <div class="toast" id="toast"></div>
  </div>`;var z=e=>{let t=document.querySelector(e);if(!t)throw Error(`요소를 찾을 수 없어요: ${e}`);return t},B={appbar:z(`#appbar`),updated:z(`#updated`),refresh:z(`#refresh`),segment:z(`#segment`),cntDeal:z(`#cntDeal`),cntEvent:z(`#cntEvent`),q:z(`#q`),qClear:z(`#qClear`),chips:z(`#chips`),filters:z(`#filters`),watch:z(`#watch`),watchToggle:z(`#watchToggle`),watchBody:z(`#watchBody`),watchForm:z(`#watchForm`),wkInput:z(`#wkInput`),wkCount:z(`#wkCount`),wkTags:z(`#wkTags`),wkQuick:z(`#wkQuick`),tgWatch:z(`#tgWatch`),stats:z(`#stats`),banner:z(`#banner`),count:z(`#count`),meta:z(`#meta`),range:z(`#range`),list:z(`#list`),below:z(`#below`),foot:z(`#foot`),toast:z(`#toast`)},V;function H(e){B.toast.textContent=e,B.toast.classList.add(`is-on`),window.clearTimeout(V),V=window.setTimeout(()=>B.toast.classList.remove(`is-on`),1700)}var U=e=>j.find(t=>t.key===e)?.label??``;function ve(e){if(!L.length)return[];let t=`${e.title} ${e.mall??``} ${e.srcCat??``}`.toLowerCase();return L.filter(e=>t.includes(e.toLowerCase()))}function ye(e){if(!L.length)return!1;let t=`${e.title} ${e.mall??``} ${e.srcCat??``}`.toLowerCase();return L.some(e=>t.includes(e.toLowerCase()))}function W(e){return I.includes(e.uid)}function be(){B.list.innerHTML=le(5),B.below.innerHTML=``,B.count.textContent=`–`,B.meta.textContent=``,B.range.textContent=``}function G(){if(B.cntDeal.textContent=P?``:String(k.length),B.cntEvent.textContent=P?``:String(A.length),P){B.updated.textContent=`불러오는 중…`;return}let e=A.filter(e=>(e.dday??999)<=7).length,t=O.tab===`deal`?[`${N} 수집`.replace(/^\s/,``),`${k.length}건`]:[`진행 중`,`${A.length}건 · 이번 주 마감 ${e}`];B.updated.innerHTML=`<span class="live-dot"></span>${d(t.join(` · `))}`}function K(){if(O.tab===`deal`){let e=new Map;for(let t of k)e.set(t.cat??`etc`,(e.get(t.cat??`etc`)??0)+1);let t=[{key:`all`,label:`전체`,n:k.length},...j.map(t=>({key:t.key,label:t.label,n:e.get(t.key)??0}))];B.chips.innerHTML=t.filter(e=>e.key===`all`||e.n>0).map(e=>`<button class="chip" data-cat="${d(e.key)}" aria-pressed="${O.cat===e.key}">${d(e.label)}<span class="n">${e.n}</span></button>`).join(``)}else{let e=A.filter(e=>(e.dday??999)<=7).length,t=A.filter(e=>e.easy).length,n=[{key:`all`,label:`전체`,n:A.length},{key:`soon`,label:`이번 주 마감`,n:e},{key:`easy`,label:`간편 참여`,n:t}];B.chips.innerHTML=n.map(e=>`<button class="chip" data-ev="${e.key}" aria-pressed="${O.evFilter===e.key}">${d(e.label)}<span class="n">${e.n}</span></button>`).join(``)}B.chips.scrollLeft=0}function q(){if(O.tab===`event`){B.filters.innerHTML=``,B.filters.hidden=!0;return}B.filters.hidden=!1;let e=new Map;for(let t of k){let n=t.mall||`기타`;e.set(n,(e.get(n)??0)+1)}let t=[...e.entries()].sort((e,t)=>t[1]-e[1]).slice(0,24).map(([e,t])=>`<option value="${d(e)}"${O.mall===e?` selected`:``}>${d(e)} ${t}</option>`).join(``),n=[{key:`new`,label:`최신순`},{key:`hot`,label:`추천순`},{key:`cmt`,label:`댓글순`},{key:`cheap`,label:`낮은 가격순`}];B.filters.innerHTML=`
    <select class="select" id="mallFilter" aria-label="쇼핑몰">
      <option value="">쇼핑몰 전체</option>${t}
    </select>
    <select class="select" id="sortFilter" aria-label="정렬">
      ${n.map(e=>`<option value="${e.key}"${O.sort===e.key?` selected`:``}>${e.label}</option>`).join(``)}
    </select>
    <button class="toggle" id="tgToday" aria-pressed="${O.todayOnly}">오늘만</button>
    <button class="toggle" id="tgFree" aria-pressed="${O.freeOnly}">무료배송</button>
    <button class="toggle" id="tgStar" aria-pressed="${O.starOnly}">찜한 딜</button>`,z(`#mallFilter`).addEventListener(`change`,e=>{O.mall=e.target.value,O.shown=24,Y()}),z(`#sortFilter`).addEventListener(`change`,e=>{O.sort=e.target.value,O.shown=24,Y()}),z(`#tgToday`).addEventListener(`click`,e=>{O.todayOnly=!O.todayOnly,e.currentTarget.setAttribute(`aria-pressed`,String(O.todayOnly)),O.shown=24,Y()}),z(`#tgFree`).addEventListener(`click`,e=>{O.freeOnly=!O.freeOnly,e.currentTarget.setAttribute(`aria-pressed`,String(O.freeOnly)),O.shown=24,Y()}),z(`#tgStar`).addEventListener(`click`,e=>{O.starOnly=!O.starOnly,e.currentTarget.setAttribute(`aria-pressed`,String(O.starOnly)),O.shown=24,Y()})}function xe(){if(O.tab===`deal`){let e=k.filter(g).length,t=k.filter(e=>te(e,3)).length,n=k.filter(_).length;B.stats.innerHTML=`
      <div class="stat hot"><span class="k">오늘 올라온 딜</span><span class="v">${e}</span></div>
      <div class="stat accent"><span class="k">최근 3시간</span><span class="v">${t}</span></div>
      <div class="stat"><span class="k">무료배송</span><span class="v">${n}</span></div>`}else{let e=A.filter(e=>(e.dday??999)<=7).length,t=A.filter(e=>e.easy).length;B.stats.innerHTML=`
      <div class="stat accent"><span class="k">진행 중 이벤트</span><span class="v">${A.length}</span></div>
      <div class="stat hot"><span class="k">이번 주 마감</span><span class="v">${e}</span></div>
      <div class="stat"><span class="k">간편 참여</span><span class="v">${t}</span></div>`}}function J(){B.wkCount.textContent=String(L.length),B.wkTags.innerHTML=L.length?L.map((e,t)=>`<span class="wk">${d(e)}<button data-wk-del="${t}" aria-label="${d(e)} 삭제">✕</button></span>`).join(``):`<div class="wk-empty">품목을 추가하면 그 키워드가 들어간 딜에 ⭐ 표시가 붙어요. (기기에만 저장)</div>`,B.wkQuick.innerHTML=_e.filter(e=>!L.includes(e)).slice(0,6).map(e=>`<button data-wk-add="${d(e)}">+ ${d(e)}</button>`).join(``),B.tgWatch.setAttribute(`aria-pressed`,String(O.watchOnly))}function Se(){let e=O.query.trim().toLowerCase(),t=k.filter(t=>!(O.cat!==`all`&&(t.cat??`etc`)!==O.cat||O.mall&&(t.mall||`기타`)!==O.mall||O.freeOnly&&!_(t)||O.starOnly&&!W(t)||O.watchOnly&&!ye(t)||O.todayOnly&&!g(t)||e&&!`${t.title} ${t.mall??``} ${t.priceRaw??``} ${t.srcCat??``}`.toLowerCase().includes(e))),n=e=>typeof e==`number`?e:-1;return t.sort((e,t)=>{if(O.sort===`hot`)return n(t.r)-n(e.r)||n(t.c)-n(e.c);if(O.sort===`cmt`)return n(t.c)-n(e.c)||n(t.r)-n(e.r);if(O.sort===`cheap`)return(typeof e.price==`number`&&e.price>0?e.price:1/0)-(typeof t.price==`number`&&t.price>0?t.price:1/0);let r=e.at?new Date(e.at).getTime():0;return(t.at?new Date(t.at).getTime():0)-r||n(t.tk)-n(e.tk)}),t}function Ce(){let e=O.query.trim().toLowerCase();return A.filter(t=>!(O.evFilter===`soon`&&(t.dday??999)>7||O.evFilter===`easy`&&!t.easy||e&&!`${t.title} ${t.prize??``} ${t.host??``}`.toLowerCase().includes(e)))}function Y(){let e=O.tab===`deal`,t=e?Se():Ce(),n=[];e?(O.cat!==`all`&&n.push(U(O.cat)||O.cat),O.mall&&n.push(O.mall),O.todayOnly&&n.push(`오늘`),O.freeOnly&&n.push(`무료배송`),O.starOnly&&n.push(`찜`),O.watchOnly&&n.push(`관심 키워드`)):O.evFilter===`soon`?n.push(`이번 주 마감`):O.evFilter===`easy`&&n.push(`간편 참여`),O.query.trim()&&n.push(`“${O.query.trim()}”`),B.count.textContent=String(t.length),B.meta.innerHTML=n.length?`<span style="color:#b0b8c1">· ${d(n.join(` · `))}</span>`:``;let r=t.slice(0,O.shown);e?B.list.innerHTML=r.map(e=>se(e,{starred:W(e),hits:ve(e),query:O.query.trim(),catLabel:U(e.cat),live:M.has(e.s??``)})).join(``):B.list.innerHTML=r.map(e=>ce(e,{query:O.query.trim()})).join(``),t.length?t.length>O.shown?(B.below.innerHTML=`<button class="more" id="more">더 보기 (${t.length-O.shown}건 남음)</button>`,z(`#more`).addEventListener(`click`,()=>{O.shown+=24,Y()})):B.below.innerHTML=``:(B.list.innerHTML=``,B.below.innerHTML=b(e?`조건에 맞는 딜이 없어요`:`조건에 맞는 이벤트가 없어요`,`필터를 풀거나 다른 키워드로 찾아보세요.`),B.range.textContent=``),B.range.textContent=e?we(r):``}function we(e){let t=e.find(e=>h(e));return t?`최신 ${h(t)}`:``}function X(){B.segment.dataset.active=O.tab,document.querySelectorAll(`.seg`).forEach(e=>{e.setAttribute(`aria-selected`,String(e.dataset.tab===O.tab))}),B.watch.hidden=O.tab!==`deal`,B.q.placeholder=O.tab===`deal`?`품목·상품명 검색 (예: 생수, 계란, 에어팟)`:`경품·브랜드 검색 (예: 갤럭시, 커피, 치킨)`,B.q.value=O.query,B.qClear.classList.toggle(`is-on`,!!O.query),G(),K(),q(),J(),xe(),Y()}function Te(){O.cat=`all`,O.mall=``,O.sort=`new`,O.todayOnly=!1,O.freeOnly=!1,O.starOnly=!1,O.watchOnly=!1,O.evFilter=`all`,O.query=``,O.shown=24,X()}function Z(e){let t=e.trim().replace(/^#/,``);t&&(L.some(e=>e.toLowerCase()===t.toLowerCase())?H(`이미 있는 키워드예요`):L.length>=30?H(`키워드는 30개까지 저장돼요`):(L=[...L,t],u(r.watch,L),J(),Y(),H(`“${t}” 추가했어요 ⭐`),D()))}B.segment.addEventListener(`click`,e=>{let t=e.target.closest(`.seg`);if(!t||!t.dataset.tab)return;let n=t.dataset.tab;n!==O.tab&&(O.tab=n,O.query=``,O.shown=24,X(),window.scrollTo({top:0,behavior:`smooth`}),D())});var Q;B.q.addEventListener(`input`,()=>{let e=B.q.value;B.qClear.classList.toggle(`is-on`,!!e),window.clearTimeout(Q),Q=window.setTimeout(()=>{O.query=e,O.shown=24,Y()},110)}),B.qClear.addEventListener(`click`,()=>{B.q.value=``,B.qClear.classList.remove(`is-on`),O.query=``,O.shown=24,Y(),B.q.focus()}),B.chips.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-cat]`);if(n?.dataset.cat){O.cat=n.dataset.cat,O.shown=24,K(),Y(),D();return}let r=t.closest(`[data-ev]`);r?.dataset.ev&&(O.evFilter=r.dataset.ev,O.shown=24,K(),Y(),D())}),B.list.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-star]`);if(n?.dataset.star){let e=n.dataset.star,t=I.indexOf(e);I=t>=0?I.filter(t=>t!==e):[...I,e],u(r.stars,I),Y(),H(t>=0?`찜을 해제했어요`:`찜했어요 ❤️`),D();return}let i=t.closest(`[data-open]`);i?.dataset.open&&(e.preventDefault(),ge(i.dataset.open))}),B.below.addEventListener(`click`,e=>{e.target.closest(`[data-reset]`)&&Te()}),B.watchToggle.addEventListener(`click`,()=>{let e=B.watchToggle.getAttribute(`aria-expanded`)===`true`;B.watchToggle.setAttribute(`aria-expanded`,String(!e)),B.watchBody.hidden=e}),B.watchForm.addEventListener(`submit`,e=>{e.preventDefault(),Z(B.wkInput.value),B.wkInput.value=``}),B.wkQuick.addEventListener(`click`,e=>{let t=e.target.closest(`[data-wk-add]`);t?.dataset.wkAdd&&Z(t.dataset.wkAdd)}),B.wkTags.addEventListener(`click`,e=>{let t=e.target.closest(`[data-wk-del]`);if(!t)return;let n=Number(t.dataset.wkDel),i=L[n];L=L.filter((e,t)=>t!==n),u(r.watch,L),J(),Y(),H(`“${i}” 삭제했어요`)}),B.tgWatch.addEventListener(`click`,()=>{O.watchOnly=!O.watchOnly,B.tgWatch.setAttribute(`aria-pressed`,String(O.watchOnly)),O.shown=24,Y()}),window.addEventListener(`scroll`,()=>{B.appbar.classList.toggle(`is-stuck`,window.scrollY>4)},{passive:!0});function Ee(e){k=Array.isArray(e.deals)?e.deals:[],j=Array.isArray(e.categories)?e.categories:[],M=new Set((e.sources??[]).filter(e=>e.live).map(e=>e.key));let t=e.generated_at_kr||e.generated_at||``,n=t.match(/(\d{1,2}:\d{2})/);N=n?n[1]:t}function De(e){A=Array.isArray(e.events)?e.events:[]}async function $(){P=!0,F=``,be(),G(),B.refresh.classList.add(`is-spinning`);try{let[e,t]=await Promise.all([s(),c()]);Ee(e.data),De(t.data),B.banner.innerHTML=e.source===`bundled`?`<div class="banner">📶 새 데이터를 받지 못해 앱에 담긴 ${d(N)} 데이터를 보여 줘요.</div>`:``,P=!1,G(),B.foot.innerHTML=`${d((e.data.sources??[]).map(e=>e.label).join(` · `))}<br>마지막 수집 ${d(N||`-`)} · 경품 ${A.length}건 진행 중`,X()}catch(e){console.error(`[hotdeal] 데이터를 읽지 못했어요.`,e),P=!1,F=`데이터를 불러오지 못했어요.`,G(),B.list.innerHTML=``,B.below.innerHTML=b(`데이터를 불러오지 못했어요`,`잠시 뒤 새로고침을 눌러 주세요.`),B.updated.textContent=`연결을 확인해 주세요`}finally{B.refresh.classList.remove(`is-spinning`)}}B.refresh.addEventListener(`click`,()=>{P||($(),H(F?`다시 불러오는 중…`:`새 데이터를 확인할게요`))}),X(),$();