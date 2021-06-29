import 'antd/dist/antd.css';
import 'antd/dist/antd.less'
import React, { Fragment } from 'react';
import {
    Row,
    Col,
    Card,
    Image,
    Input,
    Button,
} from 'antd';

import {
    PlusCircleOutlined
} from '@ant-design/icons';

const { Search } = Input;

function Pokedex() {
    return (
        <Fragment>
            <Card className='card-box-3' title='Pokedex'>
                <Row>
                    <Card style={{ borderRadius: 20, height: 700 }}>
                        <Search
                            placeholder="Enter pokemon name"
                            // onSearch={onSearch} 
                            style={{ width: 600, marginTop: 30 }}
                        >
                        </Search>
                        <br /><br /><br />
                        <p className='pokemon-name'>#132 Ditto</p>
                        <span className='pokemon-span-img'>
                            <Image
                                className='pokemon-img'
                                width='400'
                                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/132.svg"
                            />
                        </span>
                        <br />
                        <Row gutter={22}>
                            <Col span={12} className='pokemon-type'>
                                <span>Type: </span>
                                <span className='pokemon-type-content'>Normal</span>
                            </Col>
                        </Row>
                        <Row gutter={22}>
                            <Col span={12} className='pokemon-weight'>
                                <span>Weight: </span>
                                <span className='pokemon-weight-content'>40</span>
                            </Col>
                        </Row>
                        <Row gutter={22}>
                            <Col span={12} className='pokemon-height'>
                                <span>Height: </span>
                                <span className='pokemon-height-content'>3</span>
                            </Col>
                        </Row>
                        <br /><br />
                        <Button className='add-btn' icon={<PlusCircleOutlined />} size='large'>
                            Add
                        </Button>
                        <br /><br />
                    </Card>
                </Row>
            </Card>
        </Fragment>
    );
}

export default Pokedex;