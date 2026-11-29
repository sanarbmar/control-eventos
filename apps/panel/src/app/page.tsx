import { NOMBRE_SISTEMA } from '@control-eventos/compartido';

export default function Inicio() {
  return (
    <main style={{ padding: '48px 24px', maxWidth: 720, margin: '0 auto' }}>
      <h1>Panel de control de eventos</h1>
      <p>
        Esqueleto de la etapa 0 ({NOMBRE_SISTEMA}). Aquí llegarán los módulos
        del MVP: eventos, carga de asistentes, envío de QR y aforo en vivo.
      </p>
    </main>
  );
}
