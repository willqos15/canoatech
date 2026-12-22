
import { useParams, Link } from "react-router-dom";

import { projects } from "../data/projects";
import { IoArrowBack, IoCheckmarkCircle } from "react-icons/io5";


export default function ProjectDetails() {
    const { slug } = useParams();


    const project = projects.find(
        (item) => item.slug === slug
    );

    if (!project) {
        return (
            <main className="min-h-screen flex flex-col justify-center items-center gap-5 px-5">
                <h1 className="text-3xl font-extrabold text-[#367DED]">
                    Projeto não encontrado
                </h1>

                <Link
                    to="/"
                    className="flex items-center gap-2 text-[#367DED] font-bold hover:gap-3 transition-all"
                >
                    <IoArrowBack />
                    Voltar para o início
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-white text-[#243B5A]">

            {/* CONTEÚDO PRINCIPAL */}
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">

                {/* VOLTAR */}
                <Link
                    to="/#solucoes"
                    className="flex w-fit items-center justify-start gap-2 text-[#367DED] font-semibold hover:gap-3 transition-all mb-12"
                    
                >
                    <IoArrowBack size={20} />
                    Voltar para soluções
                </Link>

                {/* CABEÇALHO */}
                <section className="relative overflow-hidden bg-[#367DED] rounded-2xl p-7 sm:p-12 text-white flex items-center justify-center">

                    <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full border-40 border-white/10" />

                    <div className="relative z-10 max-w-3xl">

                        <span className="text-sm font-bold tracking-[3px] text-blue-100 uppercase">
                            Solução Canoa Tech
                        </span>

                        <h1 className="text-3xl sm:text-5xl font-extrabold mt-5 leading-tight">
                            {project.titulo}
                        </h1>

                        <p className="text-blue-50 text-base sm:text-lg mt-6 leading-relaxed max-w-2xl">
                            {project.descricao}
                        </p>

                    </div>
                </section>

                {/* FUNCIONALIDADES */}
                <section className="mt-16">

                    <div className="mb-7">
                        <span className="text-[#367DED] font-bold text-sm tracking-widest uppercase">
                            O que oferece
                        </span>

                        <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">
                            Principais funcionalidades
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                        {project.lista.map((item, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-3 p-5 rounded-xl border border-gray-200 bg-white hover:border-[#367DED] hover:shadow-md transition-all"
                            >
                                <IoCheckmarkCircle
                                    className="text-[#367DED] shrink-0 mt-0.5"
                                    size={23}
                                />

                                <p className="font-medium text-gray-700 leading-relaxed">
                                    {item}
                                </p>
                            </div>
                        ))}

                    </div>
                </section>

                {/* GALERIA */}
                <section className="mt-20">

                    <div className="mb-7">
                        <span className="text-[#367DED] font-bold text-sm tracking-widest uppercase">
                            Conheça por dentro
                        </span>

                        <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">
                            Imagens do projeto
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Confira algumas telas e funcionalidades da solução.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                        {project.imagem.map((img, index) => (
                            <div
                                key={index}
                                className="group overflow-hidden rounded-xl border border-gray-200 bg-gray-50 shadow-sm"
                            >
                                <img
                                    src={img}
                                    alt={`${project.titulo} - imagem ${index + 1}`}
                                    loading="lazy"
                                    className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                            </div>
                        ))}

                    </div>

                </section>

             

            </div>

        </main>
    );
}
