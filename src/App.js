import './App.css';
import 'antd/dist/antd.css';
import 'antd/dist/antd.less'
import React from 'react';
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

function App() {
    return (

        <div className='main-content'>
            <Row className='header-title' align='middle' justify='center'>
                <p className='title'>Pokemon League</p>
            </Row>
            <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
                <Col flex='800px'>
                    <Row>
                        <Col>
                            <Card className='card-box-1' title='Pokemon Lineup'>
                                <Row>
                                    <Col>
                                        <Card className='card-1'>
                                            <Image
                                                width='auto'
                                                height={100}
                                                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/132.svg"
                                            />
                                        </Card>
                                    </Col>
                                    <Col>
                                        <Card className='card-2'>
                                            <Image
                                                width='auto'
                                                height={100}
                                                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/132.svg"
                                            />
                                        </Card>
                                    </Col>
                                    <Col>
                                        <Card className='card-3'>
                                            <Image
                                                width='auto'
                                                height={100}
                                                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/132.svg"
                                            />
                                        </Card>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col>
                                        <Card className='card-4'>
                                            <Image
                                                width='auto'
                                                height={100}
                                                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/132.svg"
                                            />
                                        </Card>
                                    </Col>
                                    <Col>
                                        <Card className='card-5'>
                                            <Image
                                                width='auto'
                                                height={100}
                                                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/132.svg"
                                            />
                                        </Card>
                                    </Col>
                                    <Col>
                                        <Card className='card-6'>
                                            <Image
                                                width='auto'
                                                height={100}
                                                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/132.svg"
                                            />
                                        </Card>
                                    </Col>
                                </Row>

                            </Card>
                        </Col>
                    </Row>
                    <Row>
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
                    </Row>
                </Col>
                <Col flex='auto'>
                    <Row>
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
                    </Row>
                </Col>
            </Row>
        </div>

    );
}

export default App;