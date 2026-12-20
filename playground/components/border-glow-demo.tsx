import { BorderGlow, Card, Header } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const BorderGlowDemo = () => {
  return (
    <Section
      title="BorderGlow"
      description="A decorator: a glow on the border of its child that follows the mouse. Visible only on hover with a mouse."
    >
      <Case title="Ring" description="The default, placement all: the whole border glows.">
        <BorderGlow>
          <Card>all</Card>
        </BorderGlow>
      </Case>
      <Case title="One edge" description="With a placement, only that edge glows.">
        <BorderGlow placement="top">
          <Card>top</Card>
        </BorderGlow>
        <BorderGlow placement="right">
          <Card>right</Card>
        </BorderGlow>
        <BorderGlow placement="bottom">
          <Card>bottom</Card>
        </BorderGlow>
        <BorderGlow placement="left">
          <Card>left</Card>
        </BorderGlow>
      </Case>
      <Case
        title="Straight edge"
        description="On a child without a radius, such as a Header with a bottom border, the edge is a straight line."
      >
        <BorderGlow placement="bottom">
          <Header style={{ borderBottom: "var(--margo-border) solid var(--margo-color-border)" }}>
            <Header.Title>Filters</Header.Title>
          </Header>
        </BorderGlow>
      </Case>
    </Section>
  );
};
