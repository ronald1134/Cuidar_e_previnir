import { CardContainer, CardHeader, CardTitle, CardContent, CardText } from './style';

type InfoCardProps = {
    title: string;
    content: string;
};

export const InfoCard = ({ title, content }: InfoCardProps) => (
    <CardContainer>
        <CardHeader>
            <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <CardText>{content}</CardText>
        </CardContent>
    </CardContainer>
);