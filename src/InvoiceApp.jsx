import { getInvoice, calculateTotal } from "./services/getInvoice"
import { ClientView } from "./components/ClientView";
import { CompanyView } from "./components/CompanyView";
import { InvoiceView } from "./components/InvoiceView";
import { ListItemsView } from "./components/ListItemsView";
import { TotalView } from "./components/TotalView";
import { useEffect, useState } from "react";
import { FormItemsView } from "./components/FormItemsView";

const invoiceInitial = {
        id: 0,
        name: '',
        client: {
            name: '',
            lastname: '',
            address: {
                country: '',
                city: '',
                street: '',
                number: 0
            }
        },
        company: {
            name: '',
            fiscalNumber: 0
        },
        items: []       
    }

export const InvoiceApp = () => {

    const [ activeForm, setActiveForm ]  = useState(false);

    const [total, setTotal] = useState(0);

    const [counter, setCounter] = useState(4);

    const [ invoice, setInvoice] = useState(invoiceInitial);

    const [items, setItems] = useState([]);

    const { id, name, client, company} = invoice;

    
    //Busca en backend una sola vez cuando se crea el componente
    useEffect(() => {
        const data = getInvoice();
        setInvoice(data);
        console.log(data)
        setItems(data.items);
    }, [])

    useEffect(() => {
        // console.log('El counter cambió')
    }, [counter]);
    
    useEffect(() => {
        // console.log('Los items cambió')
        setTotal(calculateTotal(items));
    }, [items]);

    const handleAddItems = ({product, price, quantity}) => {
       
        setItems([...items, { 
            id: counter, 
            product: product.trim(), 
            price: +price.trim(), //convertir de string a number
            quantity: parseInt(quantity.trim(), 10) 
        }]);

        setCounter(counter + 1);
    }

    const handlerDeleteItem = (id) => {
        setItems(items.filter(item => item.id !== id))
    }
    
    const onActiveForm = () => {
        setActiveForm(!activeForm);
    }
     

    return (
        <>
            <div className="container">
                <div className="card my-5">
                    <div className="card-header">
                        Factura
                    </div>
                    
                    <div className="card-body">
                        <InvoiceView id={ id } name={ name }/>

                        <div className="row">

                            <div className="col">
                                <ClientView title="Datos del cliente" client = { client }/>
                            </div>

                            <div className="col">
                                <CompanyView title="Datos de la empresa" company= {company}/>
                            </div>

                        </div>

                        <ListItemsView  title="Productos de la factura" items= { items } handlerDeleteItem={ id => handlerDeleteItem(id) }/>
                        <TotalView total= { total }/>

                        <button 
                            className="btn btn-secondary mb-3"
                            onClick={onActiveForm}
                            >{!activeForm ? 'Agregar Items' : 'Ocultar formulario' }</button>

                        { !activeForm || <FormItemsView handler={ handleAddItems }/> }
                        
                    </div>  
                </div>
            </div>     
        </>
    )
}