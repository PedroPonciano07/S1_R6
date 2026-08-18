import React from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

const options = [
    {
        title: 'Posição atual',
        description: 'Consulte a localização utilizando o GPS',
        route: 'PosicaoGPSScreen'
    },
    {
        title: 'Rede Wifi',
        description: 'Consultar todas as redes disponiveis',
        route: 'RedesWifiScreen'
    }
    // {
    //     title: 'Teste',
    //     description: 'Teste',
    //     route: 'Teste'
    // }
]

export default function HomeScreen() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.heading}>
                    <Text style={styles.eyebrow}>RECURSOS DO DISPOSITIVO</Text>
                    <Text style={styles.title}>Escolha uma ferramenta</Text>
                    <Text style={styles.subtitle}>Explore os sensores e informações do seu dispositivo</Text>
                </View>

                <View style={styles.list}>
                    {options.map((option) => (
                        <TouchableOpacity
                            key={option.route}
                            activeOpacity={0.8}
                            style={styles.card}
                            onPress={() => navigation.navigate(option.route)}
                        >
                            <View style={styles.cardText}>
                                <Text style={styles.cardTitle}>{option.title}</Text>
                                <Text style={styles.cardDescription}>{option.description}</Text>
                            </View>
                            <Text style={styles.arrow}>{">"}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({


    
    safeArea: {
        flex: 1,               
        backgroundColor: "#F6F7F8", 
    },


    // Container principal da tela com padding lateral e espaçamento superior
    container: {
        flex: 1,               
        paddingHorizontal: 20, 
        paddingTop: 48,        
    },


    // Bloco do cabeçalho — espaçamento abaixo separa do conteúdo
    heading: {
        marginBottom: 28, 
    },


    // Texto pequeno em caixa alta (eyebrow / kicker) acima do título
    eyebrow: {
        color: "#25883E",    
        fontSize: 12,        
        fontWeight: "700",   
        letterSpacing: 1.2, 
    },


    // Título grande da tela
    title: {
        color: "#18211B",  
        fontSize: 30,     
        fontWeight: "700", 
        marginTop: 8,      
    },


    // Subtítulo descritivo abaixo do título
    subtitle: {
        color: "#66706A",  
        fontSize: 16,      
        lineHeight: 24,    
        marginTop: 10,     
    },


    // Container da lista de cards — gap define espaçamento entre os itens
    list: {
        gap: 12, 
    },


    // Estilo base de cada card de opção do menu
    card: {
        minHeight: 92,         
        alignItems: "center",  
        flexDirection: "row",  
        backgroundColor: "#FFFFFF", 
        borderRadius: 14,     
        paddingHorizontal: 18, 
        paddingVertical: 16,   
        borderWidth: 1,        
        borderColor: "#E4E8E5", 
    },


    // Área de texto dentro do card: ocupa todo o espaço disponível (exceto a seta)
    cardText: {
        flex: 1, 
    },


    // Título do card (nome da funcionalidade)
    cardTitle: {
        color: "#18211B",  
        fontSize: 17,      
        fontWeight: "700",
    },


    // Descrição curta abaixo do título do card
    cardDescription: {
        color: "#66706A",  
        fontSize: 14,      
        lineHeight: 20,    
        marginTop: 5,      
    },


    // Seta "›" no lado direito do card — indica que é navegável
    arrow: {
        color: "#25883E",  
        fontSize: 32,      
        lineHeight: 32,    
        marginLeft: 12,    
    },
});