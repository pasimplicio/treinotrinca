import React, { useMemo, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const protocol = {
  title: "Protocolo - Para Crescer e Secar",
  description: "Foco em ganhar massa muscular e perder gordura",
  workouts: [
    {
      id: 1,
      title: "Treino 1",
      status: "Pendente",
      summary: "Aquecimento + força + cardio",
      exercises: [
        {
          name: "Aquecimento",
          sets: "1",
          prescription: "1 séries × 3 a 5 minutos",
          time: "3 a 5 minutos",
          rest: "—",
          restLabel: "0",
          videoId: "8fEtSkNaQQM",
          howTo: "Aquecimento geral para preparar o corpo para o treino."
        },
        {
          name: "Abdominal com rolinho",
          sets: "3",
          prescription: "3 séries × 12 reps",
          time: "12 reps",
          rest: "50s",
          videoId: "vRi105QOGKU",
          howTo: "Execute com o tronco firme, avance apenas até onde conseguir retornar mantendo controle."
        },
        {
          name: "Agachamento livre",
          sets: "4",
          prescription: "4 séries × 10 reps",
          time: "10 reps",
          rest: "50s",
          videoId: "wzsUfTMPrEg",
          howTo: "Desça com controle, mantenha o peso no meio do pé e suba sem perder a postura."
        },
        {
          name: "Cadeira extensora",
          sets: "3",
          prescription: "3 séries × 12 reps",
          time: "12 reps",
          rest: "50s",
          videoId: "u68RNdfZymA",
          howTo: "Estenda os joelhos até contrair o quadríceps e retorne sem bater os pesos."
        },
        {
          name: "Remada curvada com barra",
          sets: "4",
          prescription: "4 séries × 10 reps",
          time: "10 reps",
          rest: "50s",
          videoId: "acDyeZn_Jug",
          howTo: "Mantenha a coluna neutra, puxe a barra em direção ao abdômen e controle a descida."
        },
        {
          name: "Supino reto com barra",
          sets: "4",
          prescription: "4 séries × 10 reps",
          time: "10 reps",
          rest: "50s",
          videoId: "pCPyqW60Wuk",
          howTo: "Apoie bem as escápulas, desça a barra com controle e empurre mantendo estabilidade."
        },
        {
          name: "Rosca direta com barra reta",
          sets: "3",
          prescription: "3 séries × 10 reps",
          time: "10 reps",
          rest: "50s",
          videoId: "w2csAtnz9kA",
          howTo: "Cotovelos próximos ao corpo, suba sem embalo e controle a fase de descida."
        },
        {
          name: "Tríceps corda no pulley",
          sets: "3",
          prescription: "3 séries × 12 reps",
          time: "12 reps",
          rest: "50s",
          videoId: "VnFopAIGO7E",
          howTo: "Trave os cotovelos ao lado do corpo e abra levemente a corda no final do movimento."
        },
        {
          name: "Cardio (esteira, bike ou elíptico)",
          sets: "1",
          prescription: "1 séries × 15 minutos",
          time: "15 minutos",
          rest: "—",
          restLabel: "0",
          videoId: "raa5u4CF2Q4",
          howTo: "Mantenha intensidade moderada e respiração controlada até completar o tempo."
        }
      ]
    },
    {
      id: 2,
      title: "Treino 2",
      status: "Pendente",
      summary: "Aquecimento + força + cardio",
      exercises: [
        {
          name: "Aquecimento",
          sets: "1",
          prescription: "1 séries × 3 a 5 minutos",
          time: "3 a 5 minutos",
          rest: "—",
          restLabel: "0",
          videoId: "8fEtSkNaQQM",
          howTo: "Aquecimento geral para preparar o corpo para o treino."
        },
        {
          name: "Abdominal declinado com peso",
          sets: "3",
          prescription: "3 séries × 15 reps",
          time: "15 reps",
          rest: "50s",
          videoId: "aPq2ojSfgxQ",
          howTo: "Mantenha o abdômen contraído, suba com controle e evite puxar o pescoço."
        },
        {
          name: "Leg press 45",
          sets: "4",
          prescription: "4 séries × 10 reps",
          time: "10 reps",
          rest: "50s",
          videoId: "DQ4-HXFlKXI",
          howTo: "Apoie bem os pés na plataforma, desça controlando a amplitude e empurre sem travar os joelhos."
        },
        {
          name: "Levantamento terra com barra",
          sets: "4",
          prescription: "4 séries × 10 reps",
          time: "10 reps",
          rest: "50s",
          videoId: "dta3aMVe9qA",
          howTo: "Mantenha a coluna neutra, barra próxima ao corpo e suba estendendo quadril e joelhos juntos."
        },
        {
          name: "Panturrilha no leg press",
          sets: "4",
          prescription: "4 séries × 12 reps",
          time: "12 reps",
          rest: "50s",
          videoId: "Ua7jx6wKyMw",
          howTo: "Use amplitude completa, contraia no topo e controle a descida sem quicar."
        },
        {
          name: "Puxada frontal aberta",
          sets: "4",
          prescription: "4 séries × 10 reps",
          time: "10 reps",
          rest: "50s",
          videoId: "_2MfZAj98tk",
          howTo: "Puxe a barra em direção ao peito, mantenha o tronco estável e retorne alongando as costas."
        },
        {
          name: "Supino inclinado com halteres",
          sets: "4",
          prescription: "4 séries × 10 reps",
          time: "10 reps",
          rest: "50s",
          videoId: "Fa-X2ByLHaY",
          howTo: "Desça os halteres com controle e empurre mantendo os ombros estáveis no banco."
        },
        {
          name: "Elevação lateral com halteres",
          sets: "3",
          prescription: "3 séries × 12 reps",
          time: "12 reps",
          rest: "50s",
          videoId: "yURmeIEl1Fg",
          howTo: "Eleve os halteres até a linha dos ombros, com cotovelos levemente flexionados e sem embalo."
        },
        {
          name: "Cardio (esteira, bike ou elíptico)",
          sets: "1",
          prescription: "1 séries × 15 minutos",
          time: "15 minutos",
          rest: "—",
          restLabel: "0",
          videoId: "raa5u4CF2Q4",
          howTo: "Mantenha intensidade moderada e respiração controlada até completar o tempo."
        }
      ]
    },
    {
      id: 3,
      title: "Treino 3",
      status: "Pendente",
      summary: "Aquecimento + força + cardio",
      exercises: [
        {
          name: "Aquecimento",
          sets: "1",
          prescription: "1 séries × 3 a 5 minutos",
          time: "3 a 5 minutos",
          rest: "—",
          restLabel: "0",
          videoId: "8fEtSkNaQQM",
          howTo: "Aquecimento geral para preparar o corpo para o treino."
        },
        {
          name: "Abdominal infra na barra livre",
          sets: "3",
          prescription: "3 séries × 12 reps",
          time: "12 reps",
          rest: "50s",
          videoId: "OKiou9UhBtk",
          howTo: "Eleve as pernas com controle, evite balanço excessivo e mantenha o abdômen firme."
        },
        {
          name: "Hack Squat",
          sets: "4",
          prescription: "4 séries × 10 reps",
          time: "10 reps",
          rest: "50s",
          videoId: "PRzZVKxpuhE",
          howTo: "Desça com controle, mantenha os pés firmes na plataforma e suba sem travar totalmente os joelhos."
        },
        {
          name: "Stiff com barra",
          sets: "4",
          prescription: "4 séries × 10 reps",
          time: "10 reps",
          rest: "50s",
          videoId: "6ZbS3jXheMw",
          howTo: "Mantenha a barra próxima às pernas, quadril para trás e coluna neutra durante todo o movimento."
        },
        {
          name: "Remada fechada unilateral com halter",
          sets: "4",
          prescription: "4 séries × 10 reps",
          time: "10 reps",
          rest: "50s",
          videoId: "rbBDsGbNsnw",
          howTo: "Puxe o halter em direção ao quadril, estabilize o tronco e controle a descida."
        },
        {
          name: "Crucifixo na máquina",
          sets: "4",
          prescription: "4 séries × 10 reps",
          time: "10 reps",
          rest: "50s",
          videoId: "9BEQWr0u-ac",
          howTo: "Feche os braços contraindo o peitoral e retorne devagar até sentir alongamento controlado."
        },
        {
          name: "Desenvolvimento com halter",
          sets: "4",
          prescription: "4 séries × 10 reps",
          time: "10 reps",
          rest: "50s",
          videoId: "DFXtzdXN_iY",
          howTo: "Empurre os halteres acima da cabeça com controle, sem arquear demais a lombar."
        },
        {
          name: "Tríceps testa com halter",
          sets: "3",
          prescription: "3 séries × 12 reps",
          time: "12 reps",
          rest: "50s",
          videoId: "xg2rDl8s2DY",
          howTo: "Mantenha os cotovelos estáveis, flexione com controle e estenda contraindo o tríceps."
        },
        {
          name: "Cardio (esteira, bike ou elíptico)",
          sets: "1",
          prescription: "1 séries × 15 minutos",
          time: "15 minutos",
          rest: "—",
          restLabel: "0",
          videoId: "raa5u4CF2Q4",
          howTo: "Mantenha intensidade moderada e respiração controlada até completar o tempo."
        }
      ]
    }
  ]
};

const emptyExercises = Array.from({ length: 9 }, (_, index) => ({
  name: `Exercício ${index + 1}`,
  prescription: "A definir",
  rest: "—"
}));

function App() {
  const [screen, setScreen] = useState("protocol");
  const [selectedWorkout, setSelectedWorkout] = useState(protocol.workouts[0]);
  const [activeExerciseIndex, setActiveExerciseIndex] = useState(0);
  const [doneByWorkout, setDoneByWorkout] = useState({});
  const [seconds, setSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (screen === "exercise" && isTimerRunning) {
      interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [screen, isTimerRunning]);

  const progress = useMemo(() => {
    const complete = protocol.workouts.filter((workout) => {
      const done = doneByWorkout[workout.id] || [];
      return workout.exercises.length && done.length >= workout.exercises.length;
    }).length;
    return {
      complete,
      percent: Math.round((complete / protocol.workouts.length) * 100)
    };
  }, [doneByWorkout]);

  function openWorkout(workout) {
    setSelectedWorkout(workout);
    setActiveExerciseIndex(0);
    setScreen("workout");
  }

  function startWorkout() {
    if (!selectedWorkout.exercises.length) return;
    setScreen("exercise");
    setSeconds(0);
    setIsTimerRunning(true);
  }

  function completeExercise() {
    const number = activeExerciseIndex + 1;
    setDoneByWorkout((current) => {
      const workoutDone = current[selectedWorkout.id] || [];
      return {
        ...current,
        [selectedWorkout.id]: workoutDone.includes(number) ? workoutDone : [...workoutDone, number]
      };
    });
    if (number < selectedWorkout.exercises.length) {
      setActiveExerciseIndex((current) => current + 1);
    }
  }

  return (
    <div className="app-shell font-app text-white">
      <main className="screen-area">
        {screen === "protocol" && <ProtocolScreen progress={progress} onOpenWorkout={openWorkout} onOpenActive={() => openWorkout(protocol.workouts[0])} />}
        {screen === "workout" && (
          <WorkoutScreen workout={selectedWorkout} onBack={() => setScreen("protocol")} onStart={startWorkout} />
        )}
        {screen === "exercise" && (
          <ExerciseScreen
            workout={selectedWorkout}
            activeIndex={activeExerciseIndex}
            done={doneByWorkout[selectedWorkout.id] || []}
            seconds={seconds}
            onPick={setActiveExerciseIndex}
            onBack={() => { setScreen("workout"); setIsTimerRunning(false); }}
            onFinish={() => { setScreen("protocol"); setIsTimerRunning(false); }}
            onComplete={completeExercise}
          />
        )}
      </main>
      <BottomNav active="Protocolos" />
    </div>
  );
}

function ProtocolScreen({ progress, onOpenWorkout, onOpenActive }) {
  return (
    <>
      <MobileActiveWorkout onOpen={onOpenActive} />
      <div className="hero-band header-brand">
        <div className="brand-icon">
          <DumbbellIcon />
        </div>
        <span className="brand-name">Treino Trinca</span>
      </div>
      <section className="content protocol-content">
        <h1 className="page-title">{protocol.title}</h1>
        <p className="page-subtitle">{protocol.description}</p>

        <div className="progress-card">
          <div>
            <strong>Progresso do programa</strong>
            <span>{progress.complete}/3 concluído(s)</span>
          </div>
          <div className="progress-number">
            <strong>{progress.percent}%</strong>
            <span>geral</span>
          </div>
        </div>

        <h2 className="section-title">Treinos do protocolo</h2>
        <div className="workout-list">
          {protocol.workouts.map((workout) => (
            <button
              key={workout.id}
              className="workout-card"
              type="button"
              onClick={() => onOpenWorkout(workout)}
            >
              <span className="number-tile">{workout.id}</span>
              <span className="workout-copy">
                <span>
                  <strong>{workout.title}</strong>
                  <em>{workout.status}</em>
                </span>
                <small>
                  <DumbbellIcon /> 9 exercício(s)
                </small>
                <small>{workout.summary}</small>
              </span>
              <ChevronIcon />
            </button>
          ))}
        </div>
      </section>
    </>
  );
}

function MobileActiveWorkout({ onOpen }) {
  return (
    <aside className="active-workout-card" aria-label="Treino ativo">
      <div className="active-icon">
        <PulseIcon />
      </div>
      <div className="active-copy">
        <span>TREINO ATIVO <PulseIcon /></span>
        <strong>Treino 1</strong>
        <small>Agora: Aquecimento</small>
      </div>
      <div className="active-progress">
        <strong>0/9</strong>
        <button type="button" onClick={onOpen}>
          Abrir <ChevronIcon />
        </button>
      </div>
    </aside>
  );
}

function WorkoutScreen({ workout, onBack, onStart }) {
  const exercises = workout.exercises.length ? workout.exercises : emptyExercises;

  return (
    <>
      <div className="hero-band">
        <button className="round-back" type="button" onClick={onBack} aria-label="Voltar">
          <ChevronLeftIcon />
        </button>
      </div>
      <section className="content workout-content">
        <h1 className="page-title">{workout.title}</h1>
        <p className="page-subtitle">{workout.summary}</p>
        <button className="primary-cta" type="button" onClick={onStart} disabled={!workout.exercises.length}>
          <PlayIcon /> Começar treino
        </button>

        <div className="list-header">
          <h2 className="section-title">Exercícios do dia</h2>
          <span>{exercises.length} no total</span>
        </div>

        <div className="exercise-list">
          {exercises.map((exercise, index) => (
            <article className="exercise-card" key={`${workout.id}-${exercise.name}`}>
              <span className="number-tile">{index + 1}</span>
              <div className="exercise-copy">
                <h3>{exercise.name}</h3>
                <p>
                  <LoopIcon />
                  <span>{exercise.prescription}</span>
                  <ClockIcon />
                  <span>{exercise.restLabel || exercise.rest}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function ExerciseScreen({ workout, activeIndex, done, seconds, onPick, onBack, onFinish, onComplete }) {
  const exercise = workout.exercises[activeIndex];
  const percent = Math.round((done.length / workout.exercises.length) * 100);
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  return (
    <section className="exercise-screen">
      <div className="runner-top">
        <button className="timer-pill" type="button" onClick={onBack}>
          <StopwatchIcon />
          <span>{minutes}:{secs}</span>
          <PauseIcon />
        </button>
        <div className="runner-progress">
          <span style={{ width: `${percent}%` }} />
        </div>
        <strong>{percent}%</strong>
        <button className="finish-button" type="button" onClick={onFinish}>
          Finalizar
        </button>
      </div>

      <div className="step-tabs" aria-label="Exercícios">
        {workout.exercises.map((item, index) => (
          <button
            key={item.name}
            className={index === activeIndex ? "active" : ""}
            type="button"
            onClick={() => onPick(index)}
            aria-label={`Exercício ${index + 1}`}
          >
            {index + 1}
          </button>
        ))}
      </div>

      <div className="exercise-detail">
        <h1 className="page-title">{exercise.name}</h1>
        <ExerciseVideo videoId={exercise.videoId} title={exercise.name} />
        <p className="exercise-count">EXERCÍCIO {activeIndex + 1} DE {workout.exercises.length}</p>

        <div className="metric-grid">
          <Metric icon={<LayersIcon />} value={exercise.sets} label="Séries" />
          <Metric icon={<StopwatchIcon />} value={exercise.time} label="Tempo" />
          <Metric icon={<FlameIcon />} value={exercise.rest} label="Descanso" />
        </div>

        <label className="weight-label" htmlFor="weight-input">Coloque sua carga:</label>
        <div className="weight-row">
          <div className="weight-input">
            <BagIcon />
            <input id="weight-input" inputMode="decimal" placeholder="Peso" aria-label="Peso em kg" />
            <span>kg</span>
          </div>
          <button className="save-button" type="button">
            <SaveIcon /> Salvar
          </button>
        </div>

        <div className="how-to">
          <h2><InfoIcon /> COMO EXECUTAR</h2>
          <p>{exercise.howTo}</p>
        </div>
      </div>

      <button className="complete-button" type="button" onClick={onComplete}>
        <CheckCircleIcon /> Concluir exercício
      </button>
    </section>
  );
}

function Metric({ icon, value, label }) {
  return (
    <div className="metric-card">
      <span>{icon}</span>
      <strong>{value}</strong>
      <small>{label}</small>
    </div>
  );
}

function ExerciseVideo({ videoId, title }) {
  if (!videoId) return null;
  return (
    <div className="video-embed" aria-label="Vídeo demonstrativo">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
        title={title || "Demonstração do exercício"}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}

function BottomNav({ active }) {
  const items = [
    ["Home", <HomeIcon />],
    ["Protocolos", <DumbbellIcon />],
    ["Treinador", <UserIcon />],
    ["Mais", <MoreIcon />]
  ];

  return (
    <nav className="bottom-nav" aria-label="Navegação principal">
      {items.map(([label, icon]) => (
        <button key={label} className={active === label ? "active" : ""} type="button">
          {icon}
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function Icon({ children, className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

function CloseIcon() { return <Icon><path d="M6 6l12 12M18 6 6 18" /></Icon>; }
function DotsIcon() { return <Icon><path d="M12 5h.01M12 12h.01M12 19h.01" /></Icon>; }
function InfoIcon() { return <Icon><path d="M12 17v-5M12 8h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></Icon>; }
function SignalIcon() { return <Icon><path d="M4 18h2M9 18h2v-5H9v5Zm5 0h2V9h-2v9Zm5 0h2V5h-2v13Z" /></Icon>; }
function DumbbellIcon() { return <Icon><path d="M7 8v8M17 8v8M4 10v4M20 10v4M7 12h10" /></Icon>; }
function ChevronIcon() { return <Icon><path d="m9 18 6-6-6-6" /></Icon>; }
function ChevronLeftIcon() { return <Icon><path d="m15 18-6-6 6-6" /></Icon>; }
function PlayIcon() { return <Icon><path d="m8 5 11 7-11 7V5Z" /></Icon>; }
function LoopIcon() { return <Icon><path d="M4 12a8 8 0 0 1 13.6-5.7M17 3v4h-4M20 12a8 8 0 0 1-13.6 5.7M7 21v-4h4" /></Icon>; }
function ClockIcon() { return <Icon><path d="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></Icon>; }
function StopwatchIcon() { return <Icon><path d="M9 2h6M12 7v5l-2 2M19 13a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></Icon>; }
function PauseIcon() { return <Icon><path d="M9 7v10M15 7v10" /></Icon>; }
function LayersIcon() { return <Icon><path d="m12 3 8 4-8 4-8-4 8-4Zm8 8-8 4-8-4m16 4-8 4-8-4" /></Icon>; }
function FlameIcon() { return <Icon><path d="M12 22c4 0 7-2.9 7-6.8 0-2.7-1.4-4.8-3.6-6.7.1 2.1-.9 3.2-2 4-1.1-3.7-3-6.4-6-8.5.4 3.4-.7 5.7-2.2 7.6A6 6 0 0 0 5 15.2C5 19.1 8 22 12 22Z" /></Icon>; }
function BagIcon() { return <Icon><path d="M8 8V6a4 4 0 0 1 8 0v2M5.5 8h13l1.5 12h-16l1.5-12Z" /></Icon>; }
function SaveIcon() { return <Icon><path d="M5 4h12l2 2v14H5V4Zm3 0v6h8V4M8 20v-6h8v6" /></Icon>; }
function CheckCircleIcon() { return <Icon><path d="m8 12 3 3 6-7M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></Icon>; }
function HomeIcon() { return <Icon><path d="m4 11 8-7 8 7v9h-5v-6H9v6H4v-9Z" /></Icon>; }
function TrendIcon() { return <Icon><path d="m4 16 5-5 4 4 7-8M16 7h4v4" /></Icon>; }
function MoreIcon() { return <Icon><path d="M5 12h.01M12 12h.01M19 12h.01" /></Icon>; }
function UserIcon() { return <Icon><path d="M18 20a6 6 0 0 0-12 0M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></Icon>; }
function PulseIcon() { return <Icon><path d="M4 13h3l2-7 4 14 2-7h5" /></Icon>; }

createRoot(document.getElementById("root")).render(<App />);
