import React, { use } from 'react';
import Cousin from './Cousin';
import { MontyContext } from './FamilyTree';

const Aunt = ({asset }) => {

    const [money, setMoney] = use(MontyContext);

    const handleAddMoney =() =>{
        setMoney(money + 5000 );
    }

    return (
        <div>
            <h3>Aunt</h3>
            <section className='flex'>
                <Cousin asset={asset} name="Meher"></Cousin>
                <Cousin name="Mohammad"></Cousin>
                <button onClick={handleAddMoney}>Add 5000 tk</button>
            </section>
        </div>
    );
};

export default Aunt;