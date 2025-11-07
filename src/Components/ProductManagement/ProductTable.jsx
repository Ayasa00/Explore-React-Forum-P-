import React from 'react';

const ProductTable = ({ products = [] }) => {
    return (
        <div>
            <h3>Products: {products.length}</h3>

            <table>
                <thead>
                    <tr>
                        <th>No.</th>
                        <th></th>
                        <th>Product</th>
                        <th></th>
                        <th>Price</th>
                        <th></th>
                        <th>Quantity</th>
                        <th></th>
                        <th>Actions</th>
                        <th></th>
                     </tr>
                </thead>
                <tbody>
                    {
                        products.map((product , index)=> <tr key={index}>
                            <td>{index + 1}</td>
                            <td></td>
                            <td>{product.name}</td>
                            <td></td>
                            <td>{product.price}</td>
                            <td></td>
                            <td>{product.quantity}</td>
                            <td></td>
                        </tr>)
                    }
                </tbody>
            </table>

        </div>
    );
};

export default ProductTable;