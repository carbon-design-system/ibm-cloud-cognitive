var T=Object.defineProperty;var r=(t,n)=>T(t,"name",{value:n,configurable:!0});import{R as e,aj as v,r as h,K as S}from"./iframe-CCIKABRJ.js";import{s as I,m as E,g as b}from"./_storybook-styles-BhqIpGtk.js";import{A as s}from"./getArgTypes-Ci8wh0IQ.js";import{W as D}from"./index-9PK_036Q.js";import{L as u}from"./ListItem-D585iLV-.js";import{U as k}from"./UnorderedList-Bm8tN-gT.js";import{D as c,u as f}from"./useDatagrid-DuOkgdqG.js";import{u as w,a as N}from"./useEditableCell-BSQ5etx0.js";import{c as x}from"./bucket-7-DwjIZOuB.js";import{T as U}from"./bucket-20-peTwRkuV.js";import"./preload-helper-Cc2_yIPf.js";import"./bucket-2-DyhJ37j7.js";import"./index-vF5469ZV.js";import"./index-B_d1WBUC.js";import"./bucket-8-CoQscrFM.js";import"./bucket-21-XxcZvw2H.js";import"./index-NwSqJM8T.js";import"./index-Dg4xMKdB.js";import"./props-helper-DxfzKyrr.js";import"./index-YEl7nLNf.js";import"./bucket-11-CYii5PY6.js";import"./Text-BGnpHef6.js";import"./devtools-BLScGfdS.js";import"./TableRow-CqHOWoTk.js";import"./wrapComponent-B8LU4nbd.js";import"./useNoInteractiveChildrenForLabel-9LEF7wQN.js";import"./bucket-1-D8y24xgx.js";import"./TableToolbar-CSMaqAF5.js";import"./bucket-0-Dg5xdQ2E.js";import"./index-B94dkvkw.js";import"./ErrorEmptyState-BNLMJj97.js";import"./EmptyState-B-EdpOpD.js";import"./EmptyStateV2.deprecated-BTRSKhE9.js";import"./Link-BY_e4-xw.js";import"./ErrorIllustration-OwgVCuzW.js";import"./useId-DQ6fn1xO.js";import"./uuidv4-Fbcg8Vng.js";import"./NoDataEmptyState-wqPQA2nb.js";import"./NoDataIllustration-Ck_sVdIY.js";import"./NotFoundEmptyState-D9q3lmx1.js";import"./NotFoundIllustration-mq-BHbrQ.js";import"./index.esm-CUUM0ctN.js";import"./usePreviousValue-BM3WNSw-.js";import"./inheritsLoose-CdLKJotq.js";import"./useResizeObserver--3FH3rp7.js";import"./useIsomorphicEffect-9vviWEpJ.js";import"./MenuItem-BlD9xSGg.js";import"./defaultItemToString-DDHghiWu.js";import"./useAttachedMenu--xVexVyY.js";import"./environment-DRRHKtsv.js";import"./useControllableState-BVJ_04AK.js";import"./index-DGlZ7jlu.js";import"./mergeRefs-BH0-8uDG.js";import"./getFocusableElements-D5asDxIQ.js";import"./index-DlON_jEx.js";import"./useClickOutside-DFqIcF3U.js";import"./AccordionItem-CVEJWK_O.js";import"./index-BGxXv7Qj.js";import"./LayerContext-BQKXjR2f.js";import"./clamp-ekNJC_Xv.js";import"./Search-mHwjDMK_.js";import"./FormContext-DxOXjbSw.js";import"./bucket-17-Ds10TNYr.js";import"./Checkbox-xj_wh6rC.js";import"./hasHelperText-CcJ_VphT.js";import"./useNormalizedInputProps-dLRrXo0y.js";import"./RadioButton-D6ZXK-wX.js";import"./DatePicker-Clxmh0Bs.js";import"./Dropdown-DMkjCSJw.js";import"./downshift.esm-DFAfRguF.js";import"./FormGroup-DxZRF4c6.js";import"./MultiSelect-BvanfKjW.js";import"./NumberInput-B-NcDNPp.js";import"./bucket-18-BhoiM2aA.js";import"./RadioButtonGroup-BnwQP1j4.js";import"./index-DKUXVt2i.js";import"./usePrefersReducedMotion-Cqb1b2PF.js";import"./usePresence-CRdzZmMF.js";import"./ActionSet-Ce1AIKxz.js";import"./ButtonSet-CpciK_1h.js";import"./InlineLoading-D03BY4g7.js";import"./useWindowResize-CLYJ5kz1.js";import"./TagSet-DAUfjk4q.js";import"./Tag-BGACRiL_.js";import"./DefinitionTooltip-D5AqdlVZ.js";import"./DismissibleTag-CE4LtS72.js";import"./ComposedModal-faAeKqzz.js";import"./isTopmostVisibleModal-ir_t5xyu.js";import"./wrapFocus-D_OEC9rG.js";import"./usePortalTarget-CaJ_QTbf.js";import"./OperationalTag-BIRIcJc9.js";import"./SkeletonText-bGOSVflU.js";import"./getNodeTextContent-CjFansOq.js";import"./TextInput-Cb5Gpick.js";import"./getAnnouncement-B0n4vXaG.js";const C=r(()=>e.createElement(v,{omitCodedExample:!0,blocks:[{description:"The `Datagrid` supports inline editing when used with the `useEditableCell` hook (previously named `useInlineEdit` in v1) and columns are provided the required configuration. The four data types supported are strings, numbers, dates, and\n        selection (dropdown)."},{description:`Below are example column configurations for the supported inline edit data types:

Default/string:
        `,source:{language:"json",code:`
  {
    Header: 'First Name',
    accessor: 'firstName',
    inlineEdit: {
      type: 'text',
      // required for including validation, this is used to set the invalid prop internally
      validator: (n) => n.length >= 40,
      // These props are passed to the Carbon component used for inline editing, in this case the TextInput
      inputProps: {
        invalidText: 'Invalid text, character count must be less than 40',
      },
    },
  }
          `}},{description:"Number",source:{language:"json",code:`
{
  Header: 'Age',
  accessor: 'age',
  width: 120,
  inlineEdit: {
    // required for including validation, this is used to set the invalid prop internally
    validator: (n) => n && n < 18,
    type: 'number',
    // These props are passed to the Carbon component used for inline editing, in this case NumberInput
    inputProps: {
      invalidText: 'Invalid number, must be 18 or greater',
    },
  },
},
          `}},{description:"Date",source:{language:"json",code:`
{
  Header: 'Active since',
  accessor: 'activeSince',
  inlineEdit: {
    type: 'date',
    inputProps: {
      // optionally pass props here to be passed through to Carbon's DatePicker component
      onChange: (newDateObj, cell) => {
        console.log(newDateObj, cell);
      },
      labelText: 'Change active since date',
      // optionally pass props here to be passed through to Carbon's DatePickerInput component
      datePickerInputProps: {
        labelText: 'Change active since date',
      },
    },
  },
},
          `}},{description:"Selection",source:{language:"json",code:`
{
  Header: 'Chart type',
  accessor: 'chartType',
  inlineEdit: {
    type: 'selection',
    inputProps: {
      // These props are passed to the Carbon component used for inline editing
      items: [
        {
          id: 'option-0',
          icon: ChartColumnFloating16,
          text: 'Column Chart',
        },
        {
          id: 'option-1',
          icon: ChartBubble16,
          text: 'Bubble Chart',
        },
        {
          id: 'option-2',
          icon: ChartVennDiagram16,
          text: 'Venn Diagram',
        },
      ],
      onChange: (item) => {
        console.log(item);
      },
    },
  },
},
          `}},{description:"Using the column structure outlined above, along with the use of the `useEditableCell` hook (previously named `useInlineEdit` in v1), the `Datagrid` will support inline editing. See example below:",source:{code:`
import { Datagrid, useDatagrid, useEditableCell } from '@carbon/ibm-products';
const App = () => {
  const [data, setData] = useState(makeData(10));
  const columns = React.useMemo(() => getInlineEditColumns(), []); // These columns follow the inline edit column configuration detailed above
  const datagridState = useDatagrid(
    {
      columns,
      data,
      onDataUpdate: setData,
    },
    useEditableCell
  );
  return <Datagrid datagridState={datagridState} />;
};
          `},story:a},{title:"Using deprecated useInlineEdit hook",description:"At this time, it is possible to still use the deprecated `useInlineEdit` hook but requires setting a feature flag. See example below:",source:{code:`
import {
  Datagrid,
  useDatagrid,
  useInlineEdit,
  pkg,
} from '@carbon/ibm-products';

const MyInlineEditDatagrid = () => {
  pkg.feature['Datagrid.useInlineEdit'] = true;
  const [data, setData] = useState(gridData);
  const datagridState = useDatagrid(
    {
      columns,
      data,
      onDataUpdate: setData,
    },
    useInlineEdit
  );
  return <Datagrid datagridState={datagridState} />;
};
          `},story:o},{title:"Opt out of editing at cell level",description:"In some cases you may want to disable editing per cell. This is possible by providing the following structure for the cell value within your row data:",source:{code:`
{
  value: '—', // Value displayed for static cell
  isStaticCell: true,
  columnId: 'lastName',
}
          `}}]}),"DocsPage");C.__docgenInfo={description:"",methods:[],displayName:"DocsPage"};const{action:g}=__STORYBOOK_MODULE_ACTIONS__,P=`${S.prefix}--datagrid`,i=`storybook-${P}__validation-code-snippet`,It={title:"Deprecated/Datagrid/EditableCell",component:c,tags:["autodocs"],parameters:{chromatic:{disableSnapshot:!0},styles:I,docs:{page:C},layout:"fullscreen",argTypes:{featureFlags:{table:{disable:!0}}}}},m={gridTitle:"Data table title",gridDescription:"Additional information if needed",useDenseHeader:!1,rowActions:[{id:"edit",itemText:"Edit",icon:x,onClick:g("Clicked row action: edit")},{id:"delete",itemText:"Delete",icon:U,isDelete:!0,onClick:g("Clicked row action: delete")}]},_=r(({...t})=>{const[n,l]=h.useState(E(10,{includeNonEditableCell:!0,column:"lastName"})),d=e.useMemo(()=>b(),[]),p=f({columns:d,data:n,onDataUpdate:l,...t.defaultGridProps},w);return e.createElement(D,{flags:{"enable-datagrid-useEditableCell":!0}},e.createElement(c,{datagridState:p}),e.createElement(k,null,e.createElement(u,null,e.createElement("p",null,"The following inline edit columns incorporate validation:",e.createElement("code",{className:i},"first_name"),e.createElement("code",{className:i},"last_name"),e.createElement("code",{className:i},"age"),e.createElement("code",{className:i},"visits"))),e.createElement(u,null,e.createElement("p",null,"The second row's"," ",e.createElement("code",{className:i},"lastName")," cell is an example of opting out of editing on a per cell basis."))))},"EditableCellUsage"),H=r(({...t})=>e.createElement(_,{defaultGridProps:{...t}}),"EditableCellTemplateWrapper"),A=r(({...t})=>{const[n,l]=h.useState(E(10)),d=e.useMemo(()=>b(),[]),p=f({columns:d,data:n,onDataUpdate:l,...t.defaultGridProps},N);return e.createElement(D,null,e.createElement(c,{datagridState:p}),e.createElement("p",null,"The following inline edit columns incorporate validation:",e.createElement("code",{className:i},"first_name"),e.createElement("code",{className:i},"last_name"),e.createElement("code",{className:i},"age"),e.createElement("code",{className:i},"visits")))},"InlineEditUsage"),O=r(({...t})=>e.createElement(A,{defaultGridProps:{...t}}),"InlineEditTemplateWrapper"),y={gridTitle:m.gridTitle,gridDescription:m.gridDescription,useDenseHeader:m.useDenseHeader},a=H.bind({});a.storyName="Using useEditableCell hook";a.argTypes={gridTitle:s.gridTitle,gridDescription:s.gridDescription,useDenseHeader:s.useDenseHeader};a.args={...y};const j="Using deprecated useInlineEdit hook",o=O.bind({});o.storyName=j;o.argTypes={gridTitle:s.gridTitle,gridDescription:s.gridDescription,useDenseHeader:s.useDenseHeader};o.args={...y};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  return <EditableCellUsage defaultGridProps={{
    ...args
  }} />;
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  return <InlineEditUsage defaultGridProps={{
    ...args
  }} />;
}`,...o.parameters?.docs?.source}}};const kt=["EditableCellUsageStory","InlineEditUsageStory"];export{a as EditableCellUsageStory,o as InlineEditUsageStory,kt as __namedExportsOrder,It as default};
//# sourceMappingURL=EditableCell.stories-Bisg07Oo.js.map
