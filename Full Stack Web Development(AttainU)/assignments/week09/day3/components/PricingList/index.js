import React, { Component } from 'react';
import PricingListItem from './../PricingListItem';

class PricingList extends Component {
    state= {
        listItems : [
            {
                type: 'Basic',
                price: ['$19.99', '$199.99'],
                features : ['500 GB Storage','2 Users Allowed','Send up to 3 GB'],
                isRecommended: false
            },
            {
                type: 'Professional',
                price: ['$24.99', '$249.99'],
                features : ['1 TB Storage','5 Users Allowed','Send up to 10 GB'],
                isRecommended: true
            },
            {
                type: 'Basic',
                price: ['$39.99', '$399.99'],
                features : ['2 TB Storage','10 Users Allowed','Send up to 10 GB'],
                isRecommended: false
            }
        ]
    }
    render() {
        return (
            <section>
                {this.state.listItems.map((item) => {
                    let {type, price, features, isRecommended} = item
                    return <PricingListItem name={type} 
                    price={this.props.option === 'annually'?price[1]:price[0]} 
                    feat1={features[0]}
                    feat2={features[1]} feat2={features[2]} 
                    bgcolor={isRecommended ? 'colored' : 'white'}
                    color={isRecommended ? 'white': 'colored'}/>
                })}
            </section>
        )
    }
}

export default PricingList;