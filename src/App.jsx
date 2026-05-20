import React, { useMemo, useState } from "react";
import {
  MessageCircle,
  ClipboardList,
  User,
  MapPin,
  Wrench,
  Phone,
  CheckCircle2,
  Camera,
  Upload,
  FileText,
  ShieldCheck,
  Users,
  CreditCard,
  Bell,
  Search,
  Star,
  Send,
  Menu,
  X,
} from "lucide-react";

const categorias = [
  {
    titulo: "⚡ Elétrica",
    itens: ["Instalação elétrica", "Curto-circuito", "Disjuntores", "Tomadas", "Padrão de energia", "Iluminação LED"],
  },
  {
    titulo: "🚰 Hidráulica",
    itens: ["Vazamentos", "Torneiras", "Caixa d'água", "Desentupimento", "Chuveiros", "Rede hidráulica"],
  },
  {
    titulo: "❄️ Climatização",
    itens: ["Instalação split", "Higienização", "Carga de gás", "Preventiva", "Reparos", "Central de ar"],
  },
  {
    titulo: "🧱 Construção e reformas",
    itens: ["Pedreiro", "Piso", "Revestimento", "Reboco", "Pintura", "Drywall"],
  },
  {
    titulo: "📹 Segurança eletrônica",
    itens: ["CFTV", "Cerca elétrica", "Alarmes", "Controle de acesso", "Fechadura digital", "Monitoramento"],
  },
  {
    titulo: "💻 Tecnologia",
    itens: ["Wi-Fi", "Roteador", "Formatação", "Suporte remoto", "Impressoras", "Rede cabeada"],
  },
  {
    titulo: "🧹 Limpeza e conservação",
    itens: ["Limpeza residencial", "Pós-obra", "Caixa d'água", "Fachada", "Dedetização", "Jardinagem"],
  },
  {
    titulo: "🚚 Frete e mudanças",
    itens: ["Carreto", "Mudança", "Entrega", "Montagem", "Desmontagem", "Transporte local"],
  },
  {
    titulo: "🚗 Serviços automotivos",
    itens: ["Socorro", "Bateria", "Som automotivo", "Insulfilm", "Elétrica auto", "Higienização"],
  },
];

const opcoesServico = categorias
  .flatMap((cat) => cat.itens.map((item) => `${cat.titulo.replace(/^[^\s]+\s/, "")} - ${item}`))
  .concat("Outro serviço");

const statusOS = [
  { nome: "Recebido", desc: "Chamado registrado no atendimento." },
  { nome: "Em análise", desc: "Equipe avaliando prioridade e profissional." },
  { nome: "Orçamento", desc: "Valor e prazo serão enviados ao cliente." },
  { nome: "Agendado", desc: "Serviço marcado com data e horário." },
  { nome: "Concluído", desc: "Atendimento finalizado e pronto para avaliação." },
];

export default function App() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [form, setForm] = useState({
    nome: "",
    telefone: "",
    cidade: "Manaus",
    bairro: "",
    endereco: "",
    servico: "",
    urgencia: "Normal",
    melhorHorario: "Manhã",
    descricao: "",
    foto: "",
    localizacao: "",
  });

  const numeroWhatsApp = "5592984323781";
  const usuarioTelegram = "seuusuario";
  const emailAtendimento = "servspro_amazo@gmail.com";
  const telefoneSms = "5592984323781";

  const numeroOS = useMemo(() => {
    const base = `${form.nome}${form.telefone}${form.servico}`.length + 1000;
    return `OS-${base}`;
  }, [form.nome, form.telefone, form.servico]);

  const mensagemTexto = useMemo(() => {
    return `🚨 NOVA ORDEM DE SERVIÇO\n` +
      `━━━━━━━━━━━━━━━\n\n` +
      `📄 Número: ${numeroOS}\n` +
      `👤 Cliente: ${form.nome || "Não informado"}\n` +
      `📞 Telefone: ${form.telefone || "Não informado"}\n\n` +
      `📍 Cidade: ${form.cidade || "Não informado"}\n` +
      `🏘️ Bairro: ${form.bairro || "Não informado"}\n` +
      `📌 Endereço: ${form.endereco || "Não informado"}\n\n` +
      `🛠️ Serviço: ${form.servico || "Não informado"}\n` +
      `⚠️ Urgência: ${form.urgencia}\n` +
      `🕐 Melhor horário: ${form.melhorHorario}\n\n` +
      `📷 Foto/Vídeo: ${form.foto || "Cliente pode enviar no WhatsApp"}\n` +
      `🗺️ Localização: ${form.localizacao || "Não informada"}\n\n` +
      `📝 Descrição:\n${form.descricao || "Não informado"}\n\n` +
      `━━━━━━━━━━━━━━━\n` +
      `✅ Cliente aguardando orçamento e atendimento.`;
  }, [form, numeroOS]);

  const mensagem = encodeURIComponent(mensagemTexto);
  const whatsappUrl = `https://wa.me/${numeroWhatsApp}?text=${mensagem}`;
  const telegramUrl = `https://t.me/${usuarioTelegram}`;
  const emailUrl = `mailto:${emailAtendimento}?subject=${encodeURIComponent("Nova ordem de serviço - " + numeroOS)}&body=${mensagem}`;
  const smsUrl = `sms:${telefoneSms}?body=${mensagem}`;

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function usarLocalizacao() {
    if (!navigator.geolocation) {
      updateField("localizacao", "Navegador sem suporte a localização");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        updateField("localizacao", `https://maps.google.com/?q=${latitude},${longitude}`);
      },
      () => updateField("localizacao", "Cliente não autorizou localização")
    );
  }

  async function copiarOS() {
    await navigator.clipboard.writeText(mensagemTexto);
    alert("Ordem de serviço copiada!");
  }

  return (
    <div className="page">
      <header className="header">
        <div className="container header-content">
          <div className="brand">
            <ClipboardList size={30} />
            <span>ServsPro Amazo</span>
          </div>

          <nav className="desktop-nav">
            <a href="#categorias">Categorias</a>
            <a href="#chamado">Abrir chamado</a>
            <a href="#painel">Atendimento</a>
            <a href="#status">Status</a>
          </nav>

          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-primary desktop-whatsapp">
            <MessageCircle size={18} /> WhatsApp
          </a>

          <button className="menu-btn" onClick={() => setMenuAberto(!menuAberto)}>
            {menuAberto ? <X /> : <Menu />}
          </button>
        </div>

        {menuAberto && (
          <div className="mobile-nav">
            <a href="#categorias" onClick={() => setMenuAberto(false)}>Categorias</a>
            <a href="#chamado" onClick={() => setMenuAberto(false)}>Abrir chamado</a>
            <a href="#painel" onClick={() => setMenuAberto(false)}>Atendimento</a>
            <a href="#status" onClick={() => setMenuAberto(false)}>Status</a>
          </div>
        )}
      </header>

      <main className="container hero">
        <section className="hero-text">
          <div className="badge">
            <CheckCircle2 size={18} /> Atendimento profissional com ordem de serviço
          </div>

          <h1>Seu cliente chama, você recebe a OS pronta no WhatsApp</h1>

          <p>
            Página responsiva para captar clientes, organizar pedidos, receber localização,
            urgência e descrição completa do serviço.
          </p>

          <div className="feature-grid">
            {[
              [User, "Cliente", "Dados e contato"],
              [Wrench, "Serviço", "Categoria e problema"],
              [MapPin, "Local", "Endereço e mapa"],
              [Send, "Envio", "WhatsApp, Email, Telegram ou SMS"],
            ].map(([Icon, title, desc]) => (
              <Card key={title}>
                <Icon size={30} />
                <h3>{title}</h3>
                <p>{desc}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="chamado" className="form-card">
          <p className="os-number">{numeroOS}</p>
          <h2>Abrir ordem de serviço</h2>
          <p className="muted">Preencha os dados para gerar o chamado.</p>

          <div className="two-cols">
            <Campo label="Nome" value={form.nome} onChange={(v) => updateField("nome", v)} placeholder="Nome do cliente" />
            <Campo label="Telefone" value={form.telefone} onChange={(v) => updateField("telefone", v)} placeholder="(92) 99999-9999" />
            <Campo label="Cidade" value={form.cidade} onChange={(v) => updateField("cidade", v)} placeholder="Manaus" />
            <Campo label="Bairro" value={form.bairro} onChange={(v) => updateField("bairro", v)} placeholder="Informe o bairro" />
          </div>

          <Campo label="Endereço completo" value={form.endereco} onChange={(v) => updateField("endereco", v)} placeholder="Rua, número, complemento e referência" />

          <label className="field">
            <span>Tipo de serviço</span>
            <select value={form.servico} onChange={(e) => updateField("servico", e.target.value)}>
              <option value="">Selecione uma categoria</option>
              {opcoesServico.map((opcao) => <option key={opcao} value={opcao}>{opcao}</option>)}
            </select>
          </label>

          <div className="field">
            <span>Urgência</span>
            <div className="urgency">
              {["Normal", "Urgente", "Emergência"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => updateField("urgencia", item)}
                  className={form.urgencia === item ? "active" : ""}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <label className="field">
            <span>Melhor horário</span>
            <select value={form.melhorHorario} onChange={(e) => updateField("melhorHorario", e.target.value)}>
              <option>Manhã</option>
              <option>Tarde</option>
              <option>Noite</option>
              <option>Qualquer horário</option>
            </select>
          </label>

          <label className="field">
            <span>Descrição do problema</span>
            <textarea value={form.descricao} onChange={(e) => updateField("descricao", e.target.value)} placeholder="Explique o que precisa ser feito..." />
          </label>

          <div className="two-cols">
            <label className="upload-box">
              <Upload size={20} />
              <span>Anexar foto/vídeo</span>
              <input type="file" accept="image/*,video/*" onChange={(e) => updateField("foto", e.target.files?.[0]?.name || "Arquivo selecionado")} />
            </label>
            <button type="button" onClick={usarLocalizacao} className="outline-box">
              <MapPin size={20} /> Usar localização
            </button>
          </div>

          <div className="send-grid">
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-primary"><MessageCircle size={20} /> Enviar no WhatsApp</a>
            <a href={emailUrl} className="btn btn-outline"><FileText size={20} /> Enviar por Email</a>
            <a href={telegramUrl} target="_blank" rel="noreferrer" className="btn btn-outline"><Send size={20} /> Chamar no Telegram</a>
            <a href={smsUrl} className="btn btn-outline"><Phone size={20} /> Enviar por SMS</a>
            <button type="button" onClick={copiarOS} className="btn btn-dark full">Copiar dados da ordem de serviço</button>
          </div>

          <div className="summary">
            <strong>Resumo:</strong> {form.servico || "Serviço não selecionado"} • {form.urgencia} • {form.bairro || "Bairro não informado"}
          </div>
        </section>
      </main>

      <section id="categorias" className="container categories-section">
        <div className="dark-card">
          <h2>Categorias e subcategorias profissionais</h2>
          <p>Estrutura pronta para captar pedidos por especialidade.</p>
          <div className="categories-grid">
            {categorias.map((categoria) => (
              <div key={categoria.titulo} className="category">
                <h3>{categoria.titulo}</h3>
                <ul>
                  {categoria.itens.map((item) => <li key={item}>• {item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="painel" className="container info-grid">
        {[
          [ShieldCheck, "Atendimento manual", "Receba a OS por WhatsApp, email, Telegram ou SMS e responda o cliente manualmente."],
          [Users, "Distribuição simples", "Copie os dados da OS e encaminhe para o técnico responsável pelo atendimento."],
          [CreditCard, "Orçamento manual", "Envie valor, prazo, PIX ou forma de pagamento diretamente pelo canal escolhido."],
        ].map(([Icon, title, desc]) => (
          <Card key={title}>
            <Icon size={34} />
            <h3>{title}</h3>
            <p>{desc}</p>
          </Card>
        ))}
      </section>

      <section id="status" className="container status-section">
        <div className="white-card">
          <div className="section-title">
            <Bell size={26} />
            <h2>Fluxo do chamado</h2>
          </div>
          <div className="status-grid">
            {statusOS.map((status, index) => (
              <div key={status.nome} className="status-card">
                <div>{index + 1}</div>
                <h3>{status.nome}</h3>
                <p>{status.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mini-grid">
        {[
          [FileText, "PDF da OS", "Preparado para gerar comprovante."],
          [Camera, "Foto/Vídeo", "Cliente informa o problema."],
          [Search, "Busca", "Filtre por bairro, serviço e urgência."],
          [Star, "Avaliação", "Cliente avalia o atendimento."],
        ].map(([Icon, title, desc]) => (
          <Card key={title}>
            <Icon size={28} />
            <h3>{title}</h3>
            <p>{desc}</p>
          </Card>
        ))}
      </section>

      <a href={whatsappUrl} target="_blank" rel="noreferrer" className="floating-whatsapp">
        <MessageCircle size={26} />
      </a>

      <footer className="footer">
        <div className="container footer-content">
          <span>© ServsPro Amazo • Atendimento e Ordem de Serviço</span>
          <span><Phone size={16} /> WhatsApp: +55 92 98432-3781</span>
        </div>
      </footer>
    </div>
  );
}

function Card({ children }) {
  return <div className="card">{children}</div>;
}

function Campo({ label, value, onChange, placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </label>
  );
}
