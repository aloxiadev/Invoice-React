import { invoice } from "../data/invoice"

export const getInvoice = () =>{

    //Modifica la factura con el total.
    // let total = 0;
    // invoice.items.forEach(item => {
    //     total = total + item.price * item.quantity;
    // })

    const total = calculateTotal(invoice.items);

    //Devolver la factura modificada
    return {...invoice, total};
}

export const calculateTotal = (items = []) => {
    return items
    .map(item => item.price * item.quantity) //Tranforma arreglo a tipo numerico multiplicando precio x cantidad
    .reduce((accumulator, currentValue) => accumulator + currentValue, 0) //Suma los valores y acumula  hasta llegar al total
}