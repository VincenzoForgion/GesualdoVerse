/* ---------- username e password gia dalla prima schermata ---------- */
{const S=$('accesso'),F=$('conto'),casa=F.parentNode,dopo=F.nextSibling,logg=()=>!$('cdentro').hidden,pronto=()=>!!IO.v&&nomeOk(IO.n);let modo='';
 const chiudi=()=>{modo='';S.hidden=true;casa.insertBefore(F,dopo)};
 const apri=m=>{modo=m;S.dataset.m=m;$('acct').textContent=m=='nuovo'?'Salva il tuo profilo':m=='entra'?'Rientra con il tuo profilo':'Il tuo account';$('actx').textContent=m=='nuovo'?'Per giocare servono username e password: sceglili e segnateli, non si possono recuperare. Con quelli ritrovi personaggio e carlini su qualsiasi telefono e da qualsiasi link.':m=='entra'?'Scrivi username e password: ritrovi il tuo personaggio, i carlini e tutto il resto.':(logg()||on?'':'Per giocare servono username e password. ')+'Se hai già un account scrivili e premi Entra. Altrimenti scegline di nuovi e premi Crea account: restano il personaggio e i carlini che hai adesso.';$('acsenza').hidden=true;$('cp').autocomplete=m=='nuovo'?'new-password':'current-password';$('acdove').append(F);$('cerr').textContent='';S.hidden=false;S.scrollTop=0};
 const linea=()=>{$('rientra').textContent=logg()?'Sei dentro con il tuo account':pronto()?'Entra o salva con username e password':'Ho già un account, rientra';$('rientra').disabled=logg();$('macc').textContent=logg()?'Attivo':'Entra o crea'};
 $('rientra').onclick=()=>apri(pronto()?'tutti':'entra');$('acchiudi').onclick=chiudi;$('macc').onclick=()=>{$('menu').hidden=true;logg()?apriB('profilo'):apri('tutti')};
 S.addEventListener('submit',e=>{if(modo=='nuovo'){e.preventDefault();e.stopImmediatePropagation();$('crea').click()}},true);
 new MutationObserver(()=>{linea();if(!modo||!logg())return;chiudi();setTimeout(()=>{benvenuto();if(!on&&pronto()&&!$('enter').disabled)$('enter').click();else if(!on)apriCrea(true)},60)}).observe($('cdentro'),{attributes:true,attributeFilter:['hidden']});
 // appena creato il personaggio si propone di salvarlo
 ENTRAV=()=>logg()?$('enter').click():apri('nuovo');const b0=benvenuto;benvenuto=()=>{b0();linea()};linea();
 // senza account non si gioca: «Entra» porta qui. Chi giocava da ospite ritrova personaggio e carlini, perche l'account nuovo salva quello che c'e sul telefono
 CONTOK=()=>{if(logg())return true;apri(pronto()?'tutti':'nuovo');return false};
 // chi esce dall'account torna alla prima schermata
 let era=false;setInterval(()=>{const l=logg();if(era&&!l&&on)location.reload();era=l},800)}
