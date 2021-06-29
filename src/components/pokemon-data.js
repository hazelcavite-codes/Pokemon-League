import 'antd/dist/antd.css';
import 'antd/dist/antd.less'
import React, { Fragment } from 'react';
import {
    Row,
    Col,
    Card
} from 'antd';

function PokemonData() {
    return (
        <Fragment>
            <Card className='card-box-2' title='Pokemon Data'>
                <Card className='card-data' style={{ borderRadius: 20, height: 270 }}>
                    <Row gutter={16, 16}>
                        <Col span={8} className='name'>
                            Name
                        </Col>
                        <Col span={8} className='name-content'>
                            Ditto
                        </Col>
                    </Row>
                    <Row gutter={16, 16}>
                        <Col span={8} className='type'>
                            Type
                        </Col>
                        <Col span={8} className='type-content'>
                            Normal
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={8} className='stats'>
                            Stats
                        </Col>
                    </Row>

                    {/* Pokemon Stats */}
                    <Row gutter={16, 14, 18}>
                        <Col span={8} />
                        <Col span={6} className='stats-class'>
                            HP
                        </Col>
                        <Col span={10} className='stats-content'>
                            39
                        </Col>
                    </Row>
                    <Row gutter={16, 14, 18}>
                        <Col span={8} />
                        <Col span={6} className='stats-class'>
                            Attack
                        </Col>
                        <Col span={10} className='stats-content'>
                            52
                        </Col>
                    </Row>
                    <Row gutter={16, 14, 18}>
                        <Col span={8} />
                        <Col span={6} className='stats-class'>
                            Defense
                        </Col>
                        <Col span={10} className='stats-content'>
                            43
                        </Col>
                    </Row>
                    <Row gutter={16, 14, 18}>
                        <Col span={8} />
                        <Col span={6} className='stats-class'>
                            Sp. Atk
                        </Col>
                        <Col span={10} className='stats-content'>
                            60
                        </Col>
                    </Row>
                    <Row gutter={16, 14, 18}>
                        <Col span={8} />
                        <Col span={6} className='stats-class'>
                            Sp. Def
                        </Col>
                        <Col span={10} className='stats-content'>
                            50
                        </Col>
                    </Row>
                    <Row gutter={16, 14, 18}>
                        <Col span={8} />
                        <Col span={6} className='stats-class' s>
                            Speed
                        </Col>
                        <Col span={10} className='stats-content'>
                            65
                        </Col>
                    </Row>
                </Card>
            </Card>
        </Fragment>
    );
}


export default PokemonData;