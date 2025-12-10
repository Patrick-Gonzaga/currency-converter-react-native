import { Picker } from "@react-native-picker/picker";
import react, { useEffect, useState } from "react";
import { View } from "react-native";


export function MyPicker(props) {

    const pickerItemList = props.currencys.map((item, index) => <Picker.Item value={item.key} key={index} label={item.key} />)

    return (
        <View style={{ borderBottomColor: '#000', borderBottomWidth: 0.5 }}>
            <Picker selectedValue={props.selected} onValueChange={(value, index) => props.onChange(value)}>
                {pickerItemList}
            </Picker>
        </View>
    )
}