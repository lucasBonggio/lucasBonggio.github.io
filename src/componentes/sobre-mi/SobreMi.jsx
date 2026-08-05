import iconoJava from '../../../public/java.svg';
import iconoPostgre from '../../../public/postgresql.svg';
import iconoReact from '../../../public/react.svg';
import iconoGit from '../../../public/git.svg';
import iconoPostman from '../../../public/postman.svg';
import './SobreMi.css';

function SobreMi() {
    return ( 
        <div className="contenedor-sobremi">
            <div className="contenedor-presentacion">
                <h2>Sobre mí</h2>
                <p>
                    Estudiante de la Tecnicatura en Desarrollo de Software, enfocado en backend con Java y Spring Boot. 
                </p>
            </div>

            <div className="contenedor-tecnologias">
                <h3>Tecnologías y Habilidades</h3>
                <div className="tecnologias">
                    <div className="item-tecnologia">
                        <img className='icono' src={iconoJava} alt="" />
                        <h3>JAVA</h3>
                    </div>
                    <div className="item-tecnologia">
                        <img className='icono' src={iconoReact} alt="" />
                        <h3>REACT</h3>
                    </div>
                    <div className="item-tecnologia">
                        <img className='icono' src={iconoPostgre} alt="" />
                        <h3>POSTGRESQL</h3>
                    </div>
                    <div className="item-tecnologia">
                        <img className='icono' src={iconoGit} alt="" />
                        <h3>GIT</h3>
                    </div>
                    <div className="item-tecnologia">
                        <img className='icono' src={iconoPostman} alt="" />
                        <h3>POSTMAN</h3>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SobreMi;