import { type Reply } from 'toe-beans-ui';
type Props = {
    reply?: Reply;
    onCue?: (event: 'send' | 'reply') => void;
};
export default function AskYuzu({ reply, onCue }: Props): import("react/jsx-runtime").JSX.Element;
export {};
