import type {ReactNode} from 'react';
import {HtmlLayout} from '@/components/DocumentShell';
import '../../globals.css';
export {viewport} from '@/lib/metadata';
export default function Layout({children}:{children:ReactNode}) {return <HtmlLayout locale="it">{children}</HtmlLayout>}
