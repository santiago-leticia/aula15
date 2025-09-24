import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

type TypeProduto={
    id:number,
    titulo:string,
    quantidade:number,
    preco:number
}

export default function ListaProduto(){
    
    const[produto, setProduto] = useState<TypeProduto[]>([])

    useEffect(()=>{
        fetch('http://localhost:5000/produto')
        .then(resp=>resp.json())
        .then(resp=>setProduto(resp))
    })

    const handleDelete=(id:number)=>{
        fetch(`http://localhost:5000/produto/${id}`,{method:"delete"})
        .then(()=> {setProduto(prev=> prev.filter(p=>p.id !==id))})
        .catch(error=>console.log(error));
    }
    
    return(
        <div className="w-3/4 mt-8 m-auto">
            <h1 className="text-blue-800 text-5xl text-center font-bold mb-8">Lista de Produtos</h1>
            <Link className="p-2.5 bg-green-500 text-white" to={'/incluir'}>Inserir Produto</Link>
            <table className="w-full border-2 border-gray-400 my-5">
                <thead>
                    <tr className="*:p-2.5 bg-blue-800 text-white">
                        <th>Título</th><th>Quantidade</th><th>Preço</th><th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        produto.map(prod=>(
                            <tr className="even:bg-gray-400 *:text-center *:p-2.5" key={prod.id}>
                                <td>{prod.titulo}</td>
                                <td>{prod.quantidade}</td>
                                <td>R$ {prod.preco.toFixed(2)}</td>
                                <td>
                                    <Link className="m-1 bg-blue-600 text-white px-2 pb-1 rounded-md hover:font-bold" to={''}>Editar</Link>
                                    <button className="m-1 bg-red-600 text-white px-2
                                    pb-0.75 rounded-md hover:font-bold">Excluir</button>
                                </td>
                            </tr>
                        ))
                    }
                    <body>
                        
                    </body>
                </tbody>
            </table>
        </div>
    )
}