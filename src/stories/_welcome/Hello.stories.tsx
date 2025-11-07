import { Meta, StoryObj } from "@storybook/react";
import { Flex, FlexItem, Section } from "layout";
import {
  Logo,
  Text,
  TextHeading,
  TextLink,
  TextLinkList,
  TextListItem,
} from "primitives";

const meta: Meta = {
  title: "SDS/Welcome",
  parameters: { layout: "centered" },
};
export default meta;

export const Welcome: StoryObj = {
  name: "Welcome",
  render: () => (
    <Section>
      <Flex container type="third" alignPrimary="center">
        <FlexItem size="major">
          <Flex direction="column" gap="400">
            <Logo />
            <TextHeading>Design Meets Code</TextHeading>
            <Text>
              Hi, I’m <strong>River Schenck</strong> — Senior Sales Engineer at Frontify.
              In this demo, I’ll walk through how <strong>Figma Code Connect</strong> closes
              the gap between design and development, using the <strong>Simple Design System (SDS)</strong> as our base.
            </Text>
            <Text>
              We’ll explore how Figma Variables, Components, and Styles sync directly to React code,
              showing a live connection between your design tokens and real, responsive components.
            </Text>

            <TextLinkList density="tight">
              <TextListItem>
                <TextLink href="https://github.com/figma/sds">
                  → View the SDS GitHub Repo
                </TextLink>
              </TextListItem>
              <TextListItem>
                <TextLink href="https://www.figma.com/community/file/1380235722331273046">
                  → Open the Figma SDS File
                </TextLink>
              </TextListItem>
              <TextListItem>
                <TextLink href="#">
                  → Jump to the Connected Components
                </TextLink>
              </TextListItem>
            </TextLinkList>

            <Text>
              Let’s see how Code Connect turns a Figma design into production-ready code —
              live, maintainable, and in sync.
            </Text>
          </Flex>
        </FlexItem>
      </Flex>
    </Section>
  ),
};
