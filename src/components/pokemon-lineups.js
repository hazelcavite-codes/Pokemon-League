import 'antd/dist/antd.css';
import 'antd/dist/antd.less'
import React, { Fragment } from 'react';
import {
    Row,
    Col,
    Card,
    Image
} from 'antd';

function PokemonLineups() {
    return (
        <Fragment>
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
        </Fragment>
    );
}


export default PokemonLineups;