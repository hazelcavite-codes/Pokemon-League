import 'antd/dist/antd.css';
import 'antd/dist/antd.less'
import React, { useState, Fragment, useEffect } from 'react';
import {
    Row,
    Col,
    Card,
    Image
} from 'antd';

import Teal from '../img/teal.png'
import Red from '../img/red.png'
import Peach from '../img/peach.png'
import Purple from '../img/purple.png'
import Green from '../img/green.png'
import Blue from '../img/blue.png'
import { reduce } from 'async';


function PokemonLineups(props) {

    const { lineupData, lineupSize } = props

    console.log('pokemon-lineup lineupData', lineupData)

    return (
        <Fragment>
            <Card className='card-box-1' title='Pokemon Lineup'>
                <Row>
                    <Col>
                        <Card className='card-1'>
                            <Image
                                className='lineup-img'
                                preview={false}
                                src={lineupData.length && lineupData[0] && 
                                    lineupData[0].img ? lineupData[0].img : Teal
                                }
                            />
                        </Card>
                    </Col>
                    <Col>
                        <Card className='card-2'>
                            <Image
                                className='lineup-img'
                                preview={false}
                                src={lineupData.length && lineupData[1] && 
                                    lineupData[1].img ? lineupData[1].img : Red
                                }                          
                            />
                        </Card>
                    </Col>
                    <Col>
                        <Card className='card-3'>
                            <Image
                                className='lineup-img'
                                preview={false}
                                src={lineupData.length && lineupData[2] && 
                                    lineupData[2].img ? lineupData[2].img : Peach
                                }
                            />
                        </Card>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <Card className='card-4'>
                            <Image
                                className='lineup-img'
                                preview={false}
                                src={lineupData.length && lineupData[3] && 
                                    lineupData[3].img ? lineupData[3].img : Purple
                                }
                            />
                        </Card>
                    </Col>
                    <Col>
                        <Card className='card-5'>
                            <Image
                                className='lineup-img'
                                preview={false}
                                src={lineupData.length && lineupData[4] && 
                                    lineupData[4].img ? lineupData[4].img : Green
                                }
                            />
                        </Card>
                    </Col>
                    <Col>
                        <Card className='card-6'>
                            <Image
                                className='lineup-img'
                                preview={false}
                                src={lineupData.length && lineupData[5] && 
                                    lineupData[4].img ? lineupData[5].img : Blue
                                }
                            />
                        </Card>
                    </Col>
                </Row>
            </Card>
        </Fragment>
    );
}


export default PokemonLineups;