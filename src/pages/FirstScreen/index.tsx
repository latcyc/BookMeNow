import styled from "styled-components";
import { ContactUs } from "./ContactUs";
import bgTop from "../../assets/images/bg-top.webp"
import bgBottom from "../../assets/images/bg-bottom.webp"


const FirstScreen = () => {
    return (<Container>
        <ContactUs />
    </Container>);
}

export default FirstScreen;

const Container = styled.div`
    background: url(${bgTop}) repeat-x top left, url(${bgBottom}) repeat-x bottom left;
    /* background-size: cover; */
`