
import Project from '../components/project';
import { projects } from '../data/projects';

export default function Solutions() {
    return (
        <section id="solucoes" className='scroll-mt-12 mt-40'>

            <h2 className='sm:text-4xl text-2xl font-extrabold text-[#367DED] py-4 pt-4'>
                SOLUÇÕES
            </h2>

            {projects.map((project) => (
                <Project
                    key={project.slug}
                    slug={project.slug}
                    titulo={project.titulo}
                    descricao={project.descricao}
                    lista={
                        <>
                            {project.lista.map((item, i) => (
                                <li key={i}>✅ {item}</li>
                            ))}
                        </>
                    }
                    imagem={project.imagem}
                />
            ))}

        </section>
    )
}
