// Contrato Turn Key e Recibo, gerados a partir de uma proposta salva
(function(){
const EMP={nome:'TESLA ENERGIA CONSULTORIA E SERVIÇOS',cnpj:'29.870.688/0001-42',ie:'20.489.017-9',
 end:'Rua Pedro Falcão, nº 05 - Bairro Rincão, na cidade de Mossoró - RN, CEP 59626-460',rep:'Priscila Samara de Queiroz Medeiros'};
const LOGO='data:image/png;base64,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';
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=v=>Number(v)||0;
const br=(v,c=2)=>num(v).toLocaleString('pt-BR',{minimumFractionDigits:c,maximumFractionDigits:c});
const hoje=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dataExt=iso=>{const[a,m,d]=iso.split('-');return `${+d} de ${['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'][m-1]} de ${a}`};

// ---------- valor por extenso ----------
const U=['','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','quatorze','quinze','dezesseis','dezessete','dezoito','dezenove'];
const D=['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'];
const C=['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos'];
function ate999(n){ if(n===100)return 'cem'; const p=[],c=Math.floor(n/100),r=n%100;
 if(c)p.push(C[c]); if(r){ if(r<20)p.push(U[r]); else p.push(D[Math.floor(r/10)]+(r%10?' e '+U[r%10]:'')); } return p.join(' e '); }
function inteiro(n){ if(!n)return 'zero'; const g=[Math.floor(n/1e6),Math.floor(n/1e3)%1000,n%1000],p=[];
 if(g[0])p.push({v:g[0],t:ate999(g[0])+(g[0]===1?' milhão':' milhões')});
 if(g[1])p.push({v:g[1],t:g[1]===1?'mil':ate999(g[1])+' mil'});
 if(g[2])p.push({v:g[2],t:ate999(g[2])});
 return p.map((x,i)=>i===0?x.t:((i===p.length-1&&(x.v<100||x.v%100===0))?' e ':' ')+x.t).join(''); }
function extenso(v){ const t=Math.round(num(v)*100),r=Math.floor(t/100),c=t%100,p=[];
 if(r)p.push(inteiro(r)+(r>=1e6&&r%1e6===0?' de':'')+(r===1?' real':' reais'));
 if(c)p.push(inteiro(c)+(c===1?' centavo':' centavos'));
 return p.join(' e ')||'zero real'; }

// ---------- formulários ----------
const CONTRATO=[['nome','Cliente'],['doc','CPF / CNPJ'],['end','Endereço do cliente'],['tel','Telefone'],['email','E-mail',0,'opc'],['uc','Unidade consumidora (UC)'],['local','Endereço da instalação'],
 ['kwp','Potência (kWp)','number'],['consumo','Consumo (kWh/mês)','number'],['irr','Irradiação (h sol/dia)','number'],['nmod','Qtd. de módulos','number'],['modulo','Módulo (marca e modelo)'],['ninv','Qtd. de inversores','number'],['inversor','Inversor (marca e modelo)'],
 ['tipoinv','Tipo de inversor',['','string','microinversor','híbrido']],['telhado','Estrutura para telhado de',['','fibromadeira','cerâmica (colonial)','metálico','laje','solo']],
 ['gmod','Garantia do módulo (anos)','number'],['ginv','Garantia do inversor (anos)','number'],['valor','Valor total (R$)','number'],
 ['pgto','Forma de pagamento',['','À vista','Entrada + saldo na entrega','Financiamento Solfácil','Financiamento Banco do Brasil','Financiamento Santander','Financiamento BNDES','Parcelado Cartão','Consórcio']],
 ['entrada','Entrada (R$), se houver','number','opc'],['parcelas','Nº de parcelas, se cartão','number','opc'],['data','Data do contrato','date'],
 ['condfin','Prazo conta da liberação do crédito (sem multa se negado)','check','opc']];
const RECIBO=[['numero','Nº do recibo'],['nome','Recebemos de'],['doc','CPF / CNPJ'],['valor','Valor recebido (R$)','number'],
 ['ref','Referente a',['','entrada','parcela','saldo final (quitação)','valor total (quitação)']],
 ['meio','Meio de pagamento',['','PIX','dinheiro','transferência bancária','cartão','boleto','financiamento Solfácil','outro financiamento']],
 ['servico','Serviço'],['data','Data','date']];

function abrirForm(titulo,campos,val,gerar){
 document.getElementById('doc-modal')?.remove();
 const m=document.createElement('div'); m.id='doc-modal';
 m.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;overflow:auto;padding:16px';
 const campo=([k,r,t])=>{const v=val[k]??''; const s='width:100%;padding:9px;border:1px solid #d0dce8;border-radius:7px;font-size:.95rem';
  if(t==='check') return `<label style="grid-column:1/-1;font-size:.85rem"><input type="checkbox" data-k="${k}"> ${r}</label>`;
  const inp=Array.isArray(t)?`<select data-k="${k}" style="${s}">${t.map(o=>`<option${o===v?' selected':''}>${o}</option>`).join('')}</select>`
   :`<input data-k="${k}" type="${t||'text'}" step="any" value="${esc(v)}" style="${s}">`;
  return `<label style="font-size:.78rem;color:#555">${r}${inp}</label>`;};
 m.innerHTML=`<div style="background:#fff;color:#1a2a3a;max-width:720px;margin:auto;border-radius:12px;padding:18px"><h3 style="margin:0 0 12px">${titulo}</h3>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px">${campos.map(campo).join('')}</div>
 <div id="doc-aviso" style="color:#c0392b;font-size:.85rem;margin:10px 0"></div>
 <button class="btn btn-primary" id="doc-ok">🖨 Gerar e imprimir / salvar PDF</button> <button class="btn btn-secondary" id="doc-x">Fechar</button></div>`;
 document.body.appendChild(m);
 m.querySelector('#doc-x').onclick=()=>m.remove();
 m.querySelector('#doc-ok').onclick=()=>{
  const d={}; m.querySelectorAll('[data-k]').forEach(e=>d[e.dataset.k]=e.type==='checkbox'?e.checked:e.value.trim());
  const falta=campos.filter(c=>c[3]!=='opc'&&!d[c[0]]).map(c=>c[1]);
  const av=m.querySelector('#doc-aviso');
  if(falta.length){av.textContent='Preencha: '+falta.join(', ');return;}
  if(num(d.valor)<=0){av.textContent='O valor precisa ser maior que zero.';return;}
  if(d.pgto==='Entrada + saldo na entrega'&&num(d.entrada)<=0){av.textContent='Informe o valor da entrada.';return;}
  if(num(d.entrada)>num(d.valor)){av.textContent='A entrada é maior que o valor total.';return;}
  if(d.consumo){const g=num(d.kwp)*num(d.irr)*30*0.8;
   if(g<num(d.consumo)*0.98&&!confirm(`A geração estimada (${br(g,0)} kWh/mês) é menor que o consumo informado (${br(d.consumo,0)}). Gerar o contrato assim mesmo?`))return;}
  const w=window.open('','_blank'); if(!w){av.textContent='O navegador bloqueou a nova aba. Libere os pop-ups.';return;}
  w.document.write(gerar(d)); w.document.close();
 };
}

const pagina=(titulo,corpo)=>`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>${titulo}</title><style>
@page{size:A4;margin:16mm 18mm}body{font-family:Arial,Helvetica,sans-serif;font-size:11pt;line-height:1.45;color:#111;max-width:174mm;margin:0 auto;padding:8px}
header{border-bottom:3px solid #8a3b0f;padding-bottom:6px;margin-bottom:14px}header img{height:34px}
h1{font-size:13pt;text-align:center;text-decoration:underline}h2{font-size:11pt;margin:14px 0 6px;break-after:avoid}
p{margin:0 0 7px;text-align:justify}ul{margin:0 0 7px 18px;padding:0}.ass{display:grid;grid-template-columns:1fr 1fr;gap:34px 30px;margin-top:40px;break-inside:avoid}
.ass div{border-top:1px solid #000;padding-top:4px;text-align:center;font-size:10pt}
</style></head><body><header><img src="${LOGO}" alt="Tesla Energia"></header>${corpo}<script>window.onload=()=>setTimeout(()=>window.print(),300)<\/script></body></html>`;

function pagamento(d){
 const v=num(d.valor),e=num(d.entrada);
 if(d.pgto.startsWith('Financiamento')) return (e?`Entrada de R$ ${br(e)} (${extenso(e)}), paga na assinatura, e o saldo de R$ ${br(v-e)} (${extenso(v-e)}) `:`O valor total de R$ ${br(v)} (${extenso(v)}) `)+
  `por meio de ${d.pgto.replace('Financiamento','financiamento junto ao')}, contratado pelo CONTRATANTE, nas condições do respectivo contrato de financiamento.`;
 if(d.pgto==='Entrada + saldo na entrega') return `Entrada de R$ ${br(e)} (${extenso(e)}), paga na assinatura do contrato, e o saldo de R$ ${br(v-e)} (${extenso(v-e)}), pago ao final do comissionamento e da entrega do DATABOOK.`;
 if(d.pgto==='Parcelado Cartão') return `${e?`Entrada de R$ ${br(e)} (${extenso(e)}) e o saldo de R$ ${br(v-e)} (${extenso(v-e)})`:`O valor total`} no cartão de crédito${d.parcelas?` em ${d.parcelas} parcelas`:''}.`;
 if(d.pgto==='Consórcio') return `Pagamento por meio de consórcio contratado pelo CONTRATANTE${e?`, com entrada de R$ ${br(e)} (${extenso(e)})`:''}.`;
 return `Pagamento à vista, no ato da assinatura do contrato.`;
}

function htmlContrato(d){
 const x=Object.fromEntries(Object.entries(d).map(([k,v])=>[k,esc(v)]));
 const kwp=br(d.kwp), lista=a=>'<ul>'+a.map(i=>`<li>${i}</li>`).join('')+'</ul>';
 const leapton=/leapton/i.test(d.modulo)?' Atenuação inferior a 2% no 1º ano e menor que 0,55% ao ano do 2º ao 25º ano; a potência de saída pode atingir 84,8% no último ano da garantia de potência de pico de 25 anos.':'';
 return pagina('Contrato - '+x.nome,`<h1>CONTRATO TURN KEY PARA PRESTAÇÃO DE SERVIÇO</h1>
<p><b>CONTRATADA:</b> ${EMP.nome}, inscrita no CNPJ nº ${EMP.cnpj}, inscrição estadual nº ${EMP.ie}, com sede na ${EMP.end}, neste ato representada por ${EMP.rep}.</p>
<p><b>CONTRATANTE:</b> ${x.nome}, CPF/CNPJ nº ${x.doc}, com endereço em ${x.end}, telefone ${x.tel}${x.email?', e-mail '+x.email:''}.</p>
<p>As partes celebram, de comum acordo, o presente CONTRATO DE PRESTAÇÃO DE SERVIÇO, conforme as cláusulas seguintes.</p>
<h2>1. DO OBJETO</h2>
<p>1.1. Prestação de serviços na modalidade turn key, compreendendo projeto, fornecimento de materiais, instalação e comissionamento de um gerador fotovoltaico (GEF) de ${kwp} kWp, na unidade consumidora nº ${x.uc}, situada em ${x.local}, para atender o consumo informado pelo CONTRATANTE de ${br(d.consumo,0)} kWh/mês.</p>
<p>1.2. O GEF é composto por ${x.nmod} módulo(s) fotovoltaico(s) ${x.modulo} e ${x.ninv} inversor(es) ${x.inversor}, do tipo ${x.tipoinv}, além de cabos solares, conectores MC4 e demais materiais inerentes, conforme a Proposta Comercial (ANEXO 01). A venda dos equipamentos é direta pelo distribuidor, com intermediação da CONTRATADA, que encaminhará a nota fiscal ao CONTRATANTE.</p>
<p>1.3. Os módulos serão Classe A, com certificações aplicáveis (TIER 1, TÜV, IEC 61215, ISO 9001, ISO 14001, INMETRO e PROCEL, para importados; INMETRO e PROCEL, para nacionais).</p>
<p>1.4. Estrutura de fixação para telhado/base de ${x.telhado}, com fixadores em aço inox 304 e perfis em alumínio 6060-T5.</p>
<p>1.5. A CONTRATADA elaborará o projeto junto à COSERN e executará as atividades técnicas e burocráticas necessárias: troca de titularidade e alteração de carga, quando necessárias; projeto elétrico, diagramas e memoriais; estudo de dimensionamento e viabilidade; solicitação de parecer técnico, vistoria e substituição do medidor; fixação da estrutura; instalação de módulos, inversores, condutos, condutores e proteções CC e CA; comissionamento e cadastro do monitoramento.</p>
<p>1.6. <b>Serviços não incluídos</b>, a cargo do CONTRATANTE:</p>${lista(['obras civis para instalação e sustentação do GEF;','obras civis para adequação da rede elétrica interna;','pagamentos ou obras exigidos pela concessionária para adequação da rede de distribuição;','troca do quadro de distribuição ou adequações no padrão de entrada;','contratação de seguro (riscos diversos) do GEF.'])}
<p>1.7. <b>Imprevistos:</b> obras civis não previstas no projeto inicial, constatadas na instalação, correrão por conta do CONTRATANTE. A critério exclusivo da CONTRATADA, esses custos poderão ser rateados entre as partes, na proporção e forma por ela definidas.</p>
<p>1.8. <b>Geração:</b> o GEF foi dimensionado para o consumo médio de ${br(d.consumo,0)} kWh/mês, com performance ratio de 80% e margem de erro de 5% para mais ou para menos. A geração depende de manutenção preventiva ao menos uma vez por ano e das condições das instalações elétricas do CONTRATANTE.</p>
<h2>2. DO VALOR E DA FORMA DE PAGAMENTO</h2>
<p>2.1. O valor total é de R$ ${br(d.valor)} (${extenso(d.valor)}).</p><p>2.2. ${esc(pagamento(d))}</p>
<h2>3. DOS PRAZOS</h2>
<p>3.1. O prazo de execução é de 90 dias, contados da ${d.condfin?'liberação do financiamento':'assinatura do contrato'}.${d.condfin?' Caso o crédito não seja aprovado, o contrato fica sem efeito, sem multa para as partes.':''}</p>
<p>3.2. A CONTRATADA poderá suspender a contagem do prazo sempre que o CONTRATANTE deixar de cumprir suas obrigações, respondendo este pelos custos extras.</p>
<p>3.3. O prazo poderá ser prorrogado em caso de:</p>${lista(['caso fortuito, força maior ou dificuldade de acesso ao imóvel;','fatos técnicos imprevistos que paralisem os trabalhos ou exijam substituição de materiais indisponíveis;','atraso no fornecimento dos equipamentos por terceiros;','alteração do projeto pelo CONTRATANTE.'])}
<h2>4. DA RESCISÃO</h2>
<p>4.1. O contrato poderá ser rescindido por inadimplemento não sanado em 30 dias corridos da notificação escrita, ou por inexecução total ou parcial. A parte infratora pagará multa de 10% do valor do contrato, sem prejuízo de perdas e danos e lucros cessantes.</p>
<p>4.2. A rescisão unilateral pelo CONTRATANTE, fora da hipótese anterior, exige aviso escrito com 15 dias de antecedência e multa de 10% do valor do contrato. Se o fornecimento ou a instalação já tiverem começado, o CONTRATANTE pagará também os equipamentos e serviços encomendados, fornecidos ou realizados, apurados pela CONTRATADA, com compensação dos valores já pagos, em até 10 dias do recebimento do demonstrativo.</p>
<p>4.3. O CONTRATANTE poderá rescindir o contrato se o atraso na entrega, somadas as prorrogações da cláusula 3.3, ultrapassar 100% do prazo inicial. Nesse caso, a CONTRATADA devolverá todos os valores pagos e pagará multa de 10% do valor do contrato.</p>
<h2>5. DAS GARANTIAS</h2>
<p>5.1. A CONTRATADA garante que o equipamento atende às especificações técnicas quando operado dentro dos limites de projeto e conforme as instruções de operação.</p>
<p>5.2. Na garantia, a obrigação da CONTRATADA limita-se a reparar ou substituir, a seu critério, equipamento ou parte que, devidamente instalado, usado e mantido, apresente defeito de material ou mão de obra.</p>
<p>5.3. A garantia não cobre desgaste normal, erros de operação, falta ou erro de manutenção, manuseio inadequado, equipamentos desligados por mais de 30 dias sem a devida manutenção, nem danos por erosão, corrosão ou intempéries.</p>
<p>5.4. A garantia é anulada pela violação de lacres, pela recusa de visita técnica, ou por modificação, remoção, reinstalação ou substituição sem consentimento prévio e escrito da CONTRATADA.</p>
<p>5.5. Prazos: <b>módulos</b>, ${x.gmod} anos contra defeitos de fabricação, da nota fiscal.${leapton} <b>Inversor</b>, ${x.ginv} anos, da nota fiscal. <b>Estrutura</b>, 14 anos, da nota fiscal. <b>Serviços de instalação</b>, 1 ano, da instalação.</p>
<p>5.6. A CONTRATADA trocará equipamentos defeituosos nos termos e prazos da lei, e não responde por danos, atrasos ou perda de rendimento decorrentes de:</p>${lista(['negligência ou mau uso;','caso fortuito ou força maior, como vendavais, tempestades, granizo, vandalismo e furto, ou sombreamento por árvores e novas construções;','obras civis não previstas no projeto inicial;','mudanças no projeto ou na estrutura feitas pelo CONTRATANTE ou terceiros;','atrasos por fatores fora de seu controle, inclusive importação e desembaraço;','descumprimento de prazos pela concessionária.'])}
<p>5.7. <b>Taxa extra:</b> será cobrada do CONTRATANTE taxa de R$ 250,00 (duzentos e cinquenta reais) por visita não coberta pela garantia, como: configurar o inversor em nova rede wi-fi; reconfigurar o aplicativo por mau uso; problema de sobretensão da rede; envio de nova lista de rateio.</p>
<h2>6. DAS OBRIGAÇÕES DA CONTRATADA</h2>${lista(['fornecer os equipamentos e executar a instalação descrita na cláusula 1;','usar equipamentos adequados e pessoal qualificado, assumindo a responsabilidade por sua contratação;','não interferir desnecessariamente em instalações ou serviços existentes;','evitar danos ou perturbação a terceiros;','exigir do seu pessoal o cumprimento das normas de segurança e o uso de EPI;','prestar informação clara e adequada sobre produtos e serviços.'])}
<h2>7. DAS OBRIGAÇÕES DO CONTRATANTE</h2>${lista(['pagar os valores nas condições da cláusula 2;','fornecer os documentos e informações exigidos pelo projeto e pela concessionária;','permitir o acesso ao imóvel para instalação, vistoria e assistência;','garantir que o telhado ou a base suporte o peso do sistema e que as instalações elétricas estejam em condições adequadas;','disponibilizar internet wi-fi no local para o monitoramento;','não alterar, remover ou permitir intervenção de terceiros no GEF sem consentimento escrito;','realizar manutenção preventiva ao menos uma vez por ano.'])}
<h2>8. DAS DISPOSIÇÕES GERAIS</h2>
<p>8.1. Os riscos de perda ou dano dos equipamentos passam ao CONTRATANTE no recebimento da mercadoria.</p>
<p>8.2. A CONTRATADA executará os projetos conforme os padrões e normas técnicas aplicáveis.</p>
<p>8.3. Fica eleito o foro de Mossoró - RN para dirimir dúvidas deste contrato.</p>
<p>E, por estarem justas e contratadas, assinam o presente em 2 vias de igual teor, na presença de duas testemunhas.</p>
<p>Mossoró - RN, ${dataExt(d.data)}.</p>
<div class="ass"><div>${x.nome}<br>CPF/CNPJ ${x.doc}<br>CONTRATANTE</div><div>${EMP.nome}<br>CNPJ ${EMP.cnpj}<br>CONTRATADA</div><div>Testemunha 1<br>Nome e CPF:</div><div>Testemunha 2<br>Nome e CPF:</div></div>`);
}

function htmlRecibo(d){
 const x=Object.fromEntries(Object.entries(d).map(([k,v])=>[k,esc(v)]));
 return pagina('Recibo '+x.numero,`<h1>RECIBO Nº ${x.numero}</h1><p style="text-align:right;font-size:16pt"><b>R$ ${br(d.valor)}</b></p>
<p>Recebemos de <b>${x.nome}</b>, CPF/CNPJ nº ${x.doc}, a importância de <b>R$ ${br(d.valor)} (${extenso(d.valor)})</b>, por meio de ${x.meio}, referente a ${x.ref} do serviço: ${x.servico}.</p>
<p>Para clareza, firmamos o presente recibo.</p><p>Mossoró - RN, ${dataExt(d.data)}.</p>
<div class="ass" style="grid-template-columns:1fr;max-width:90mm;margin:60px auto 0"><div>${EMP.nome}<br>CNPJ ${EMP.cnpj}</div></div>`);
}

async function carregar(id){
 const {data:p}=await db.from('propostas').select('*,clientes(*),mod:modulo_id(*),inv:inversor_id(*)').eq('id',id).single();
 if(!p){toast('Proposta não encontrada',false);return null;}
 const c=p.clientes||{};
 const end=[c.logradouro,c.numero,c.bairro,c.cidade&&c.estado?c.cidade+' - '+c.estado:c.cidade,c.cep&&'CEP '+c.cep].filter(Boolean).join(', ');
 return {p,c,end,mod:p.mod||{},inv:p.inv||{}};
}

// direto do cadastro do cliente, sem proposta
const endereco=c=>[c.logradouro,c.numero,c.bairro,c.cidade&&c.estado?c.cidade+' - '+c.estado:c.cidade,c.cep&&'CEP '+c.cep].filter(Boolean).join(', ');
async function cliente(id){
 const {data:c}=await db.from('clientes').select('*').eq('id',id).single();
 if(!c)toast('Cliente não encontrado',false); return c;
}
const marca=(f,m)=>[f,m].filter(Boolean).join(' ');
window.gerarContratoCliente=async function(id){
 const c=await cliente(id); if(!c)return; const end=endereco(c);
 abrirForm('📝 Contrato — confira os dados',CONTRATO,{nome:c.nome,doc:c.cpf_cnpj,end,tel:c.telefone,email:c.email,uc:c.uc_geradora,local:end,
  kwp:c.potencia_kwp,irr:5.9,nmod:c.qtd_modulos,modulo:marca(c.fabricante_modulos,c.modelo_modulos),ninv:c.qtd_inversores,inversor:marca(c.fabricante_inversor,c.modelo_inversor),data:hoje()},htmlContrato);
};
window.gerarReciboCliente=async function(id){
 const c=await cliente(id); if(!c)return;
 const n=new Date(), z=v=>String(v).padStart(2,'0');
 abrirForm('🧾 Recibo — informe o que foi recebido',RECIBO,{numero:`C-${hoje().replace(/-/g,'')}-${z(n.getHours())}${z(n.getMinutes())}`,nome:c.nome,doc:c.cpf_cnpj,servico:'',data:hoje()},htmlRecibo);
};
window.gerarContrato=async function(id){
 const r=await carregar(id); if(!r)return; const {p,c,end,mod,inv}=r;
 abrirForm('📝 Contrato — confira os dados',CONTRATO,{nome:c.nome,doc:c.cpf_cnpj,end,tel:c.telefone,email:c.email,uc:c.uc_geradora,local:end,
  kwp:p.potencia_kwp?(+p.potencia_kwp).toFixed(2):'',consumo:p.consumo_kwh,irr:p.irradiacao,nmod:p.n_modulos,modulo:mod.nome,ninv:1,inversor:inv.nome,
  valor:p.valor_final,pgto:p.forma_pagamento,parcelas:p.parcelas,data:hoje()},htmlContrato);
};
window.gerarRecibo=async function(id){
 const r=await carregar(id); if(!r)return; const {p,c}=r;
 abrirForm('🧾 Recibo — informe o que foi recebido',RECIBO,{numero:(p.numero||'')+'-R1',nome:c.nome,doc:c.cpf_cnpj,
  servico:`sistema fotovoltaico de ${br(p.potencia_kwp)} kWp (proposta ${p.numero||''})`,data:hoje()},htmlRecibo);
};
window.TeslaDocs={htmlContrato,htmlRecibo,extenso};
})();
