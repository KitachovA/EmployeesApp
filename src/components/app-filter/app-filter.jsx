import { Component } from 'react';

import './app-filter.css';

class AppFilter extends Component {
    constructor(props) {
        super(props)
        this.state = {
            filterWord: 'Всі співробітники'
        }
    }

    onUpdateFilter = (e) => {
        const filterWord = e.target.textContent;
        this.setState({ filterWord });
        this.props.onUpdateFilter(filterWord);
    }

    render() {
        const buttonsText = ['Всі співробітники', 'На підвищення', 'З/П більше 1000$'];

        const buttons = buttonsText.map((btn, i) => {
            const active = this.state.filterWord === btn;
            const clazz = active ? 'btn-light' : 'btn-outline-light';
            return (
                <button
                    className={`btn ${clazz}`}
                    type="button"
                    key={i}
                    onClick={this.onUpdateFilter}>{btn}</button>
            )
        })

        return (
            <div className="btn-group">
                {buttons}
            </div>
        )
    }
}

export default AppFilter


