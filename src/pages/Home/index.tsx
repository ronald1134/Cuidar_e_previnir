import { InfoCard } from "../../components/InfoCard";
import {
    MainContainer,
    PageTitle,
    CardsGrid,
    CallToActionBox,
    CallToActionTitle,
    CallToActionText,
    InfoBox,
    InfoBoxTitle,
    InfoBoxText
} from './style';

export const Home = () => (
    <MainContainer>
        <PageTitle>Sobre o Projeto</PageTitle>

        <CardsGrid>
            <InfoCard
                title="🛡️ Prevenção é o melhor cuidado"
                content="O HIV pode ser prevenido com o uso de preservativos e a realização de testes regulares. A informação é a chave para uma vida sexual saudável e segura. Converse com profissionais de saúde e mantenha-se sempre informado sobre as formas de prevenção."
            />

            <InfoCard
                title="💊 Tratamento e Qualidade de Vida"
                content="O tratamento antirretroviral permite viver com qualidade e sem transmitir o vírus. Com o acompanhamento médico adequado, pessoas com HIV podem ter uma vida plena e saudável. Busque orientação médica especializada!"
            />

            <InfoCard
                title="🤝 Apoio e Não Discriminação"
                content="É fundamental combater o preconceito e oferecer apoio às pessoas que vivem com HIV. O estigma prejudica a prevenção e o tratamento. Todos merecem respeito, cuidado e acesso à informação de qualidade."
            />

            <InfoCard
                title="🏥 Onde Buscar Ajuda"
                content="Procure unidades básicas de saúde, centros de testagem e aconselhamento (CTA) ou hospitais especializados. O SUS oferece teste gratuito e tratamento completo. Não hesite em buscar ajuda profissional quando precisar."
            />
        </CardsGrid>

        <CallToActionBox>
            <CallToActionTitle>
                🧠 Teste seus conhecimentos no nosso quiz educativo!
            </CallToActionTitle>
            <CallToActionText>
                Navegue para a seção Quiz e descubra o quanto você sabe sobre prevenção ao HIV.
            </CallToActionText>
        </CallToActionBox>

        <InfoBox>
            <InfoBoxTitle>📈 Por que os dados importam?</InfoBoxTitle>
            <InfoBoxText>
                Os dados estatísticos mostrados na lateral ajudam a compreender a dimensão global e nacional do HIV.
                Conhecer os números nos permite entender a importância da prevenção e do tratamento adequado.
                Cada estatística representa vidas reais e a necessidade contínua de educação e conscientização.
            </InfoBoxText>
        </InfoBox>
    </MainContainer>
);