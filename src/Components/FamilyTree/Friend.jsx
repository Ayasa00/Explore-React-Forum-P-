import React, { use } from 'react';
import { MontyContext } from './FamilyTree';

const Friend = () => {

    const [money, setMoney]= use(MontyContext);


    return (
        <div>
            <h3>Friend</h3>
            <p>Family got :{money}</p>
            <button>Add 5000 tk</button>
        </div>
    );
};

export default Friend;