import React, {useState, useEffect} from 'react';
import {View, Text, Button, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        alignItems: "center",
    },
    text: {
        fontSize:20,
        fontWeight: 'bold',
        margin: 10,
    },
});

const App = () => {
    const [count, setCount] = useState(0);
    const [price, setPrice] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        setCount(count - 1);
    };

    useEffect(() => {
        setPrice(count * 150000);
    }, [count]);

    return (
        <View style={styles.container}>
            <Text>Simple Calculator App</Text>
            <Text style={styles.text}>Count: {count}</Text>
            <Button title='Increment' onPress={increment} />
            <Button title='Decrement' onPress={decrement} />
            <Text style={styles.text}>{price}</Text>
        </View>
    )
}

export default App;