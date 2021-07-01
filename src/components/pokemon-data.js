import 'antd/dist/antd.css';
import 'antd/dist/antd.less'
import React, { Fragment } from 'react';
import {
    Row,
    Col,
    Card,
    Empty
} from 'antd';

function PokemonData() {
    
    return (
        <Fragment>
            <Card className='card-box-2' title='Pokemon Data'>
                <Card className='card-data' style={{ borderRadius: 20, height: 270 }}>
                    <Empty />
                </Card>
            </Card>
        </Fragment>
    );
}


export default PokemonData;