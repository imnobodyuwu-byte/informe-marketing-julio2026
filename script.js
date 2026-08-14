document.documentElement.classList.add('js-enabled');

window.addEventListener('DOMContentLoaded', function(){
  var reportView = document.getElementById('report-view');
  var journeyView = document.getElementById('journey-view');
  var journeyFrame = document.getElementById('journey-frame');
  var tabs = document.querySelectorAll('.view-tab');

  function setView(name){
    var isReport = name === 'report';
    tabs.forEach(function(tab){
      var active = tab.dataset.view === name;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    reportView.classList.toggle('active', isReport);
    journeyView.classList.toggle('active', !isReport);

    if (!isReport && !journeyFrame.src) {
      journeyFrame.src = 'customer-journey.html';
    }
  }

  tabs.forEach(function(tab){
    tab.addEventListener('click', function(){ setView(tab.dataset.view); });
  });

  setView('report');

  setTimeout(function(){
    document.documentElement.classList.add('loaded');
  }, 60);

  var fmt = function(n){ return n.toLocaleString('es-CO'); };

  /* ---------- 1. SOCIAL MEDIA ---------- */
  var METRICS = [
    {name:"Visualizaciones", fb:[668,1594,"+138,6%"], ig:[2593,5390,"+107,9%"],
     note:"Periodo anterior calculado a partir del valor actual y la variación reportada por Meta."},
    {name:"Alcance / espectadores", fb:[426,939,"+120,4%"], ig:[766,1659,"+116,6%"],
     note:"Alcance de Instagram: 1.392 de las 1.659 cuentas alcanzadas no seguían la marca."},
    {name:"Interacciones", fb:[1,8,"+700%"], ig:[65,239,"+267,7%"],
     note:"Los Reels concentran el 100% de la interacción en Facebook."},
    {name:"Piezas publicadas", fb:[5,25,"+400%"], ig:[9,24,"+166,7%"],
     note:"49 piezas en total. La cadencia es la causa identificable del salto en alcance."},
    {name:"Seguidores netos", fb:[null,-3,"−3"], ig:[null,27,"+27"],
     note:"Facebook: 9 nuevos contra 12 bajas. Es el único indicador del mes en negativo."}
  ];

  function drawBars(i){
    var m = METRICS[i], max = 0, html = "";
    [m.fb,m.ig].forEach(function(d){ [d[0],d[1]].forEach(function(v){ if(v!==null&&Math.abs(v)>max) max=Math.abs(v); }); });
    if(max===0) max=1;
    [["Facebook",m.fb],["Instagram",m.ig]].forEach(function(row){
      var lbl=row[0], d=row[1], neg = d[1]<0;
      if(d[0]!==null){
        html += '<div class="cmp"><span class="tag">'+lbl+' · antes</span><div class="track"><b class="before" style="width:'+(Math.abs(d[0])/max*100)+'%"></b><span>'+fmt(d[0])+'</span></div></div>';
      }
      html += '<div class="cmp"><span class="tag">'+lbl+(d[0]!==null?' · ahora':'')+'</span><div class="track'+(neg?'':' hi')+'">'+
              '<b class="now" style="width:'+(Math.abs(d[1])/max*100)+'%;background:'+(neg?'var(--rojo)':'var(--amar)')+'"></b>'+
              '<span>'+fmt(d[1])+'  <em style="font-style:normal;opacity:.75">'+d[2]+'</em></span></div></div>';
    });
    document.getElementById('bars').innerHTML = html;
    document.getElementById('mName').textContent = m.name;
    document.getElementById('mNote').textContent = m.note;
  }
  var tabs = document.querySelectorAll('#metricTabs button');
  tabs.forEach(function(b){
    b.addEventListener('click',function(){
      tabs.forEach(function(x){x.setAttribute('aria-selected','false');});
      b.setAttribute('aria-selected','true');
      drawBars(+b.dataset.m);
    });
  });
  drawBars(0);

  /* ---------- 2. DOT GRIDS ---------- */
  document.querySelectorAll('.dots').forEach(function(el){
    var f=+el.dataset.f, t=+el.dataset.t, c=el.dataset.c==='r'?'r':'f', s='';
    for(var i=0;i<t;i++) s += '<i class="'+(i<f?c:'')+'"></i>';
    el.innerHTML = s;
  });

  /* ---------- 3. BUYER PERSONA MATRIX ---------- */
  var PF = [
    {id:"1A",tag:"Familia",title:"Compra para su familia",seg:"S1 · Gerentes del hogar",
     rec:"Media",red:"Sí",prog:"A medias",
     why:"Cambia a quién le quedan los puntos: ella compra y ella acumula, así que la titularidad coincide con quien decide.",v:["md","si","md"]},
    {id:"1B",tag:"Encargo",title:"Compra por encargo de otro hogar",seg:"S1 · Gerentes del hogar",
     rec:"Muy alta",red:"Casi no",prog:"No",
     why:"Genera compras de alta frecuencia, pero los puntos pueden quedar registrados en la cédula equivocada. Es el problema de titularidad.",v:["si","no","no"]},
    {id:"2A",tag:"Paciente",title:"El paciente va él mismo",seg:"S2 · Tratamiento continuo",
     rec:"Alta",red:"No",prog:"Sí",
     why:"Es el único perfil al que el programa le sirve completo hoy. No se le alcanza por redes sociales: hay que llegarle en el punto de venta.",v:["si","no","si"]},
    {id:"2B",tag:"Familiar",title:"El familiar hace la compra",seg:"S2 · Tratamiento continuo",
     rec:"Alta",red:"Sí",prog:"A medias",
     why:"Cambia en qué canal se pauta: compra para otro, decide con criterio de cuidador y sí está en redes.",v:["si","si","md"]},
    {id:"3A",tag:"Se cuida",title:"Se cuida antes de enfermarse",seg:"S3 · Autocuidado",
     rec:"Baja",red:"Sí",prog:"No",
     why:"Sí alcanza el mínimo, pero el premio son $5.000 en medicamento y ella compra por gusto, no por ahorro. Es un problema de idioma, no de umbral.",v:["no","si","no"]},
    {id:"3B",tag:"Malestar",title:"Resuelve el malestar puntual",seg:"S3 · Autocuidado",
     rec:"Episódica",red:"Sí",prog:"No",
     why:"Necesitaría 57 meses para alcanzar los 5.000 puntos. Los puntos vencen a los 12: acumula, no llega y pierde. ",v:["no","si","no"]}
  ];
  var ROWS = [
    {label:"Recurrencia de compra", key:"rec"},
    {label:"¿Lo alcanzo por redes?", key:"red"},
    {label:"¿El programa hoy le sirve?", key:"prog"}
  ];
  var sel = 5;

  function paintMatrix(){
    document.getElementById('pfRow').innerHTML =
      '<th style="background:var(--ink2)"></th>' + PF.map(function(p,i){
        return '<th class="'+(i===sel?'sel':'')+'"><button class="pfbtn" data-i="'+i+'"><b>'+p.id+'</b><span>'+p.tag+'</span></button></th>';
      }).join('');
    document.getElementById('mtxBody').innerHTML = ROWS.map(function(r,ri){
      return '<tr><th>'+r.label+'</th>' + PF.map(function(p,i){
        return '<td class="'+(i===sel?'sel':'')+'"><span class="v-'+p.v[ri]+'">'+p[r.key]+'</span></td>';
      }).join('') + '</tr>';
    }).join('');
    var p = PF[sel];
    document.getElementById('pfDetail').innerHTML =
      '<div class="eyebrow" style="color:var(--dim2)">'+p.seg+'</div>'+
      '<h3 style="font-family:var(--disp);font-weight:700;font-size:22px;margin:0 0 10px">'+p.id+' · '+p.title+'</h3>'+ 
      '<p class="cap" style="max-width:70ch;font-size:14px">'+p.why+'</p>';
    document.querySelectorAll('.pfbtn').forEach(function(b){
      b.addEventListener('click',function(){ sel = +b.dataset.i; paintMatrix(); });
    });
  }
  paintMatrix();

  /* ---------- 4. SIMULADOR DE UMBRAL ---------- */
  var MIN_PUNTOS = 5000, PESOS_X_PUNTO = 100, VENCE = 12;
  var NECESARIO = MIN_PUNTOS * PESOS_X_PUNTO;
  var MAXM = 60;

  function sim(){
    var spend = +document.getElementById('sim').value;
    var months = NECESARIO / spend;
    var shown = months > MAXM ? MAXM : months;
    var pct = Math.min(shown / MAXM * 100, 100);
    var ok = months <= VENCE;

    document.getElementById('simSpend').textContent = '$' + fmt(spend);
    document.getElementById('simMonths').textContent = months > MAXM ? '60+' : Math.round(months);
    document.getElementById('simMonths').style.color = ok ? 'var(--amar)' : 'var(--rojo)';

    var fill = document.getElementById('simFill');
    fill.style.width = pct + '%';
    fill.className = 'fill' + (ok ? '' : ' bad');

    document.getElementById('simExp').style.left = (VENCE / MAXM * 100) + '%';
    document.getElementById('simVal').textContent = (months > MAXM ? '60+' : Math.round(months)) + ' meses';
    document.getElementById('simVal').style.color = ok ? '#2A1C00' : 'var(--bone)';

    var v = document.getElementById('simVerdict');
    if(ok){
      v.className = 'verdict';
      v.innerHTML = 'Con $' + fmt(spend) + ' al mes llega a los 5.000 puntos en <b>' + Math.round(months) +
        ' meses</b> y alcanza a redimir antes del vencimiento. Recibe <b>$5.000</b> sobre $' + fmt(NECESARIO) +
        ' de compra acumulada: una tasa de retorno del 1%.';
    } else {
      v.className = 'verdict bad';
      v.innerHTML = 'Con $' + fmt(spend) + ' al mes necesitaría <b>' + (months > MAXM ? 'más de 60' : Math.round(months)) +
        ' meses</b> para alcanzar el mínimo. Los puntos vencen a los 12: acumula, no llega y pierde. ' +
        'El programa, tal como está, no le sirve a este cliente.';
    }
  }
  document.getElementById('sim').addEventListener('input', sim);
  sim();

  /* ---------- 5. BENCHMARKING ---------- */
  var BENCH = [
    {c:"Rol de la app", n:16, t:17, d:"16 de 17 tienen app · 7 la usan como eje central", ps:"Único sin app", bad:true},
    {c:"Beneficio a paciente crónico", n:8, t:17, d:"8 de 17 lo ofrecen", ps:"No lo tiene", bad:true},
    {c:"Cashback o dinero digital", n:9, t:17, d:"9 de 17 lo ofrecen", ps:"No lo tiene", bad:true},
    {c:"Niveles o gamificación", n:9, t:17, d:"9 de 17 tienen mecánica de avance", ps:"No aplica", na:true}
  ];
  document.getElementById('benchBody').innerHTML = BENCH.map(function(b){
    var dots = '';
    for(var i=0;i<b.t;i++) dots += '<i class="'+(i<b.n?'f':'')+'"></i>';
    return '<tr><td class="crit">'+b.c+'</td><td><div class="dots sm">'+dots+'</div>'+ 
           '<span class="cap">'+b.d+'</span></td>'+ 
           '<td class="ps '+(b.bad?'no':(b.na?'na':''))+'">'+b.ps+'</td></tr>';
  }).join('');

  /* ---------- 6. GANTT ---------- */
  var T0 = new Date(2026,4,1).getTime(), T1 = new Date(2026,11,31).getTime();
  function pos(d){ return (new Date(d).getTime() - T0) / (T1 - T0) * 100; }
  var GANTT = [
    {n:"Benchmarking · 17 marcas", bars:[{a:"2026-05-23",b:"2026-07-16",l:"23 may – 16 jul"}]},
    {n:"Social media · brief mensual", bars:[{a:"2026-06-15",b:"2026-12-31",l:"desde el 15 de junio, mensual"}]},
    {n:"Buyer persona · 6 perfiles", bars:[{a:"2026-06-24",b:"2026-08-15",l:"24 jun · en revisión"}]},
    {n:"MEFID · diagnóstico de campo", bars:[
      {a:"2026-07-23",b:"2026-07-30",l:"F1+F2"},
      {a:"2026-09-03",b:"2026-09-07",l:"Barranquilla",k:"plan"}]},
    {n:"Campaña interna", bars:[{a:"2026-07-22",b:"2026-12-31",l:"desde el 22 de julio"}]},
    {n:"Campaña Meta (externa)", bars:[{a:"2026-07-24",b:"2026-09-30",l:"en proceso",k:"plan"}]},
    {n:"Piloto UGC · 3 creadoras", bars:[
      {a:"2026-07-01",b:"2026-08-08",l:"publica 8 ago"},
      {a:"2026-08-24",b:"2026-09-03",l:"pieza 2",k:"plan"}]},
    {n:"Cohorte UGC · Sergio Arboleda", bars:[
      {a:"2026-08-17",b:"2026-08-24",l:"lanzamiento",k:"dot"},
      {a:"2026-09-21",b:"2026-12-18",l:"piloto de contenido · 21 sep – 18 dic",k:"plan"}]}
  ];
  document.getElementById('gantt').innerHTML = GANTT.map(function(r){
    var bars = r.bars.map(function(b){
      var l = pos(b.a), w = Math.max(pos(b.b) - l, 1.6);
      return '<div class="gtbar '+(b.k||'')+'" style="left:'+l+'%;width:'+w+'%" data-range="'+b.a+' → '+b.b+'" data-label="'+b.l+'">'+b.l+'</div>';
    }).join('');
    return '<div class="gtm"><div class="nm">'+r.n+'</div><div class="gtlane">'+bars+'</div></div>';
  }).join('');

  var hoverTip = document.createElement('div');
  hoverTip.className = 'hover-tip';
  document.body.appendChild(hoverTip);
  document.querySelectorAll('.gtbar').forEach(function(bar){
    bar.addEventListener('mouseenter', function(){
      hoverTip.textContent = bar.dataset.label + ' · ' + bar.dataset.range;
      hoverTip.style.opacity = '1';
    });
    bar.addEventListener('mousemove', function(event){
      hoverTip.style.left = (event.pageX + 14) + 'px';
      hoverTip.style.top = (event.pageY + 14) + 'px';
      hoverTip.style.transform = 'translate(-2px,-2px)';
    });
    bar.addEventListener('mouseleave', function(){
      hoverTip.style.opacity = '0';
    });
  });

  /* ---------- 7. SCROLLSPY ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('#nav a'));
  var targets = links.map(function(a){ return document.querySelector(a.getAttribute('href')); });
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          var i = targets.indexOf(e.target);
          links.forEach(function(a){ a.classList.remove('on'); });
          if(i>-1) links[i].classList.add('on');
        }
      });
    },{rootMargin:"-25% 0px -65% 0px"});
    targets.forEach(function(t){ if(t) io.observe(t); });
  }
});
