import './App.css';
import 'antd/dist/antd.css';
import 'antd/dist/antd.less'
import React from 'react';
import {
    Row,
    Col
} from 'antd';
import PokemonLineups from './components/pokemon-lineups';
import PokemonData from './components/pokemon-data';
import Pokedex from './components/pokedex';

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
                            <PokemonLineups />
                        </Col>
                    </Row>
                    <Row>
                        <PokemonData />
                    </Row>
                </Col>
                <Col flex='auto'>
                    <Row>
                        <Pokedex />
                    </Row>
                </Col>
            </Row>
        </div>
    );
}

export default App;