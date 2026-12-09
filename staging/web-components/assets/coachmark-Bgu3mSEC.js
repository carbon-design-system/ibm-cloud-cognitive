import{u as p,j as o,M as h,C as r,A as e}from"./blocks-DjAzBtka.js";import{C as d,T as c,F as i}from"./coachmark.stories-r3kC0sZo.js";import{s as a}from"./codePreviewer-Yh2nfVPj.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-B3e_aG-V.js";import"./coachmark-beacon-Dn2PQPRZ.js";import"./state-CGUvpdjx.js";import"./host-listener-kwRZOB_f.js";import"./index-CqmG0iDp.js";import"./popover-content-DymlEC9h.js";import"./deep-shadow-contains-5sWJ4hXj.js";import"./class-map-BeXmkw6j.js";import"./button-BpNZowYJ.js";import"./button-skeleton-Dudn5AO5.js";import"./16-D5maUdCH.js";import"./16-BJ-s22c-.js";import"./icon-loader-SYHa-2ad.js";import"./16-B_l_7QwJ.js";import"./collection-helpers-DS5mzmOk.js";import"./16-z4EPQvwm.js";import"./skeleton-text-ChdPPjdy.js";import"./dropdown-skeleton-Df_xiRXK.js";import"./16-DvgjsF02.js";import"./form-Bv1Rg7Di.js";import"./validity-CzEiVmrf.js";import"./16-C1hWzIbz.js";import"./16-B8NH1ntc.js";import"./16-D0aIqdwb.js";import"./16-C2f9e6nj.js";import"./progress-bar-CtAeq-6P.js";import"./16-DSuDh1sQ.js";import"./skeleton-icon-C7rgFvHw.js";import"./16-CpWssUJX.js";import"./breadcrumb-skeleton-DwAZrxIs.js";import"./link-B-JD7aP_.js";import"./definition-tooltip-C0xuffaH.js";import"./icon-button-Cao_gZ6U.js";import"./overflow-menu-item-Bexnw1nc.js";import"./consume-e6w6dLXM.js";import"./16-DYhtUhBA.js";import"./16-BpKA4nzT.js";import"./index-CXs7kzKH.js";import"./16-DOn1njS0.js";import"./style-map-B7JncEU6.js";import"./checkbox-CP6EYpYi.js";import"./checkbox-skeleton-DKtLgCdF.js";import"./code-snippet-skeleton-DfnO-6Go.js";import"./16-iEvmxbCa.js";import"./if-non-empty-Bon4Edar.js";import"./tab-skeleton-DiXGYxbk.js";import"./file-uploader-item-B5u8tjbs.js";import"./loading-YA5BZkUn.js";import"./inline-loading-CgTr1Ffg.js";import"./radio-button-skeleton-BiP9FFuk.js";import"./search-skeleton-DCIjagqK.js";import"./form-item-7cr-ox85.js";import"./form-group-Dli3lqtD.js";import"./32-C0ZjVU10.js";import"./toast-notification-CQeBIXfS.js";import"./16-D3CzXAJU.js";import"./16-Ci-Iy0jC.js";import"./text-input-cJgDZx-e.js";import"./16-B9g2nIv4.js";import"./text-input-skeleton-qM_V4jSc.js";import"./layer-BvMuRvn8.js";import"./modal-label-CKAZVJ1S.js";import"./20-CvqWH37X.js";import"./actionable-notification-button-B7XoaqJq.js";import"./number-input-skeleton-DmbZbMyl.js";import"./16-DXyY1wqk.js";import"./textarea-skeleton-D5-4GUyP.js";import"./static-DxdcmK7H.js";import"./20-q75D_U8N.js";import"./switcher-divider-Ch2l3b7-.js";import"./progress-step-BuDqXx5N.js";import"./slider-skeleton-Dik6r02L.js";import"./tag-Cg7xS416.js";import"./tile-group-CsuLPnBZ.js";import"./toggle-DiMRvwiE.js";import"./stack-CIIc_W6i.js";import"./20-CC0orbQS.js";import"./ref-CS0SgIFO.js";import"./index-mQG544CL.js";import"./16-DSpKrZTh.js";import"./16-Cb7P2Dje.js";import"./16-CfG0rDIQ.js";import"./16-DdDEGe5r.js";import"./16-BggJfAoA.js";import"./index-DkSYGz6Z.js";import"./16-C_7DXZKc.js";import"./16-BsOTR82k.js";import"./16-LR5LqMCE.js";import"./16-CPU3a-Kb.js";import"./20-CEm2HUGl.js";import"./16-aWrrgdCQ.js";import"./16-Dmu1QWqc.js";import"./16-C22St5FV.js";import"./16-C-Ba_D2f.js";import"./16-CFYMBMYp.js";import"./16-gUhxGjnI.js";import"./16-BswKfa1f.js";import"./20-3muJ_g4f.js";const l=`/**
 * @license
 *
 * Copyright IBM Corp. 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { prefix } from '../../globals/settings';
import { coachmarkDetailsSignal } from './coachmark-context';

export const handleClick = () => {
  const coachmark = document.querySelector('c4p-coachmark');
  coachmark?.toggleAttribute('open');
};

export const handleDone = () => {
  const coachmark = document.querySelector('c4p-coachmark');
  coachmark?.removeAttribute('open');
};

export const handleCoachmarkOpened = () => {
  const details = coachmarkDetailsSignal.get();

  setTimeout(() => {
    if (details.floating) {
      // Focus on drag handle for floating coachmark
      const header = document.querySelector(\`\${prefix}-coachmark-header\`);
      const dragHandle = header?.shadowRoot?.querySelector(
        \`.\${prefix}--coachmark-header-drag-handle\`
      ) as HTMLElement;
      dragHandle?.focus();
    } else {
      // Focus on done button for non-floating coachmark
      const doneButton = document.querySelector(
        '.coachmark-body cds-button'
      ) as HTMLElement;
      doneButton?.focus();
    }
  }, 100);
};
`,s=[`const el = document?.body.querySelector('my-app');

`+l.replace(/import\s+.*?from\s+['"].*?['"];?\s*/g,"").replace(/export\s+/g,"").replace(/\/\*\*[\s\S]*?\*\//g,"").replace(/document\.querySelector\(/g,"el?.shadowRoot?.querySelector(").trim()],u=[`import iconLoader from '@carbon/web-components/es/globals/internal/icon-loader.js';
import Crossroads from '@carbon/icons/es/crossroads/16.js';
`];function m(n){const t={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...p(),...n.components};return o.jsxs(o.Fragment,{children:[o.jsx(h,{of:d}),`
`,o.jsx(t.h1,{id:"coachmark",children:"Coachmark"}),`
`,o.jsxs(t.blockquote,{children:[`
`,o.jsxs(t.p,{children:[`💡 Check our
`,o.jsx(t.a,{href:"https://stackblitz.com/github/carbon-design-system/ibm-products/tree/main/packages/ibm-products-web-components/examples/coachmark",rel:"nofollow",children:"Stackblitz"}),`
example implementation.`]}),`
`]}),`
`,o.jsx(t.p,{children:o.jsx(t.a,{href:"https://pages.github.ibm.com/carbon/ibm-products/components/onboarding/coachmark/usage",rel:"nofollow",children:"Usage guidelines"})}),`
`,o.jsxs(t.p,{children:[o.jsx(t.a,{href:"https://pages.github.ibm.com/carbon/ibm-products/components/onboarding/coachmark/usage",rel:"nofollow",children:"Coachmark"}),`
are used to call out specific functionality or concepts within the UI that may not be intuitive but are important for the user to gain an understanding of the product’s main value and discover new use cases. They can be used for first-time use, as well as secondary onboarding and to highlight new functionality.`]}),`
`,o.jsx(t.h2,{id:"getting-started",children:"Getting started"}),`
`,o.jsx(t.p,{children:"Here's a quick example to get you started."}),`
`,o.jsx(t.h3,{id:"js-via-import",children:"JS (via import)"}),`
`,o.jsx(t.pre,{children:o.jsx(t.code,{className:"language-javascript",children:`import '@carbon/ibm-products-web-components/es/components/coachmark/index.js';
import '@carbon/ibm-products-web-components/es/components/coachmark/coachmark-beacon/index.js';
import '@carbon/web-components/es/components/button/index.js';
import Crossroads from '@carbon/icons/es/crossroads/16.js';
`})}),`
`,o.jsx(t.h3,{id:"html",children:"HTML"}),`
`,o.jsx(t.h3,{id:"tooltip",children:"Tooltip"}),`
`,o.jsx(t.pre,{children:o.jsx(t.code,{className:"language-html",children:`  <c4p-coachmark
    align='bottom'
    .open=\${true}
    .highContrast=\${true}
    .caret=\${true}
    selector-primary-focus=".done-button"
  >
    <c4p-coachmark-beacon
      label="Show information"
      .expanded=\${true}
      @c4p-coachmark-beacon-clicked=\${handleClick}
      slot="trigger"
    >
    </c4p-coachmark-beacon>
    <c4p-coachmark-header
      class="coachmark-header"
      closeIconDescription="close icon"
    ></c4p-coachmark-header>
    <c4p-coachmark-body class="coachmark-body">
      <h2>Hello World</h2>
      <p>this is a description test</p>
      <cds-button size="sm">Done</cds-button>
    </c4p-coachmark-body>
  </c4p-coachmark>
`})}),`
`,o.jsx(t.h3,{id:"floating",children:"Floating"}),`
`,o.jsx(t.pre,{children:o.jsx(t.code,{className:"language-html",children:`  <c4p-coachmark
    align="bottom"
    .open=\${true}
    .highContrast=\${true}
    .floating=\${true}
  >
    <cds-button
      kind="tertiary"
      slot="trigger"
      class="trigger-btn"
      @click=\${handleClick}
    >Show information \${iconLoader(ArrowRight as any, { slot: 'icon' })}
    </cds-button>
    <c4p-coachmark-header
    class="coachmark-header"
    closeIconDescription="close icon"
    ></c4p-coachmark-header>
    <c4p-coachmark-body class="coachmark-body">
      <h2>Hello World</h2>
      <p>this is a description test</p>
      <cds-button size="sm">Done</cds-button>
    </c4p-coachmark-body>
  </c4p-coachmark>
`})}),`
`,o.jsx(t.h3,{id:"example-usage",children:"Example Usage"}),`
`,o.jsx(t.h3,{id:"tooltip-1",children:"Tooltip"}),`
`,o.jsx(r,{of:c,additionalActions:[{title:"Open in Stackblitz",onClick:()=>a({story:c,customFunctionDefs:s,componentName:"coachmark"})}]}),`
`,o.jsx(t.h3,{id:"floating-1",children:"Floating"}),`
`,o.jsx(r,{of:i,additionalActions:[{title:"Open in Stackblitz",onClick:()=>a({story:i,customFunctionDefs:s,customImports:u,componentName:"coachmark"})}]}),`
`,o.jsxs(t.h2,{id:"c4p-coachmark-attributes-properties-and-events",children:[o.jsx(t.code,{children:"<c4p-coachmark>"})," attributes, properties and events"]}),`
`,o.jsx(e,{of:"c4p-coachmark"}),`
`,o.jsxs(t.h2,{id:"c4p-coachmark-header-attributes-properties-and-events",children:[o.jsx(t.code,{children:"<c4p-coachmark-header>"})," attributes, properties and events"]}),`
`,o.jsx(e,{of:"c4p-coachmark-header"}),`
`,o.jsxs(t.h2,{id:"c4p-coachmark-body-attributes-properties-and-events",children:[o.jsx(t.code,{children:"<c4p-coachmark-body>"})," attributes, properties and events"]}),`
`,o.jsxs(t.p,{children:["The ",o.jsx(t.code,{children:"<c4p-coachmark-body>"})," component serves as a container for the coachmark’s main content."]})]})}function pt(n={}){const{wrapper:t}={...p(),...n.components};return t?o.jsx(t,{...n,children:o.jsx(m,{...n})}):m(n)}export{s as customFunctionArr,u as customImportArr,pt as default};
