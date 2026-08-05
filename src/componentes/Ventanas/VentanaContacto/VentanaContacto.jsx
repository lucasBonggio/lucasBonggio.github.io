import { useRef, useState } from 'react';
import './VentanaContacto.css';
import { sendForm } from "@emailjs/browser";

const serviceId = 'service_q3l6znq';
const templateId = 'template_d0xr3vc';
const publicKey = 'UDjWgMmHZKH3DpAQ4';


function VentanaContacto({cerrar}) {
    const [enviando, setEnviando] = useState(false);
    const [mensaje, setMensaje] = useState("");
    const form = useRef();

    const enviarEmail = async (e) => {
        e.preventDefault();

        setEnviando(true);

        try {
            await sendForm(serviceId, templateId, form.current, publicKey);

            setMensaje("¡Mensaje enviado con éxito!");
            e.target.reset();

            setTimeout(() => cerrar(), 2500);
        } catch (error) {
            console.error(error);
            setMensaje("Hubo un error al enviar el mensaje.");
        } finally {
            setEnviando(false);
        }
    };

    return(
        <div className="overlay">
    <div className="contenedor-modal">

        <button
            className="boton-cerrar"
            onClick={cerrar}
        >
            &times;
        </button>

        <div className="contenedor-formulario">

            <h3>CONTÁCTAME</h3>

            <form
                ref={form}
                className="form"
                onSubmit={enviarEmail}
            >

                <div className="grupo-campo">
                    <label htmlFor="name">Nombre</label>
                    <input
                        id="name"
                        type="text"
                        name="from_name"
                        className="campo-input"
                        placeholder="Tu nombre"
                        required
                    />
                </div>

                <div className="grupo-campo">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        name="from_email"
                        className="campo-input"
                        placeholder="tu@email.com"
                        required
                    />
                </div>

                <div className="grupo-campo campo-completo">
                    <label htmlFor="subject">Asunto</label>
                    <input
                        id="subject"
                        type="text"
                        name="subject"
                        className="campo-input"
                        placeholder="Ej: Oferta laboral"
                    />
                </div>

                <input
                    type="hidden"
                    name="sent_at"
                    value={new Date().toLocaleString("es-AR")}
                />

                <div className="grupo-campo campo-completo">
                    <label htmlFor="message">Mensaje</label>
                    <textarea
                        id="message"
                        name="message"
                        className="campo-textarea"
                        placeholder="Escribime tu propuesta..."
                        rows="6"
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={enviando}
                >
                    {enviando ? "Enviando..." : "Enviar mensaje"}
                </button>

            </form>

            {mensaje && (
                <p className="mensaje-email">
                    {mensaje}
                </p>
            )}

        </div>

    </div>
</div>
    );
}

export default VentanaContacto;