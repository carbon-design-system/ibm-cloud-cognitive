var T=Object.defineProperty;var r=(t,n)=>T(t,"name",{value:n,configurable:!0});import{R as e,aj as v,r as h,K as S}from"./iframe-nQ7LIX8-.js";import{s as I,m as E,g as b}from"./_storybook-styles-B8o0FymU.js";import{A as s}from"./getArgTypes-Ci8wh0IQ.js";import{W as D}from"./index-C6yL5N6M.js";import{L as u}from"./ListItem-k3NRYzVs.js";import{U as k}from"./UnorderedList-BVbUeWjz.js";import{D as c,u as f}from"./useDatagrid-mabFO0AZ.js";import{u as w,a as N}from"./useEditableCell-XvxV6czL.js";import{c as x}from"./bucket-7-Br6s9aIP.js";import{T as U}from"./bucket-20-DqnJazTN.js";import"./preload-helper-Cc2_yIPf.js";import"./bucket-2-VTXxkGsL.js";import"./index-C0qaiPE7.js";import"./index-DCGnwdpv.js";import"./bucket-8-C5vWEa3m.js";import"./bucket-21-C6QKV_5e.js";import"./index-p7Wgw5sE.js";import"./index-MGKnbw3A.js";import"./props-helper-yNeXm3v_.js";import"./index-DwS7pde6.js";import"./bucket-11-Balv5S9V.js";import"./Text-BkUtfQvA.js";import"./devtools-COVmGkTg.js";import"./TableRow-DyHLVxTU.js";import"./wrapComponent-DeT87tZT.js";import"./useNoInteractiveChildrenForLabel-BPZ8RlAN.js";import"./bucket-1-Buat3XY0.js";import"./TableToolbar-DhSFTSSv.js";import"./bucket-0-C6iOPY0a.js";import"./index-CBRRrD0E.js";import"./ErrorEmptyState-Dqm7dsmG.js";import"./EmptyState-BmkRO0pj.js";import"./EmptyStateV2.deprecated-r9rH8PLz.js";import"./Link-BZ61Cmzt.js";import"./ErrorIllustration-CZAQTVWW.js";import"./useId-scag_-XL.js";import"./uuidv4-Fbcg8Vng.js";import"./NoDataEmptyState-EIDt9qNC.js";import"./NoDataIllustration-BqQd401H.js";import"./NotFoundEmptyState-COCLCrT4.js";import"./NotFoundIllustration-jzMPlHji.js";import"./index.esm-DADzbtN6.js";import"./usePreviousValue-Bcagg_wM.js";import"./inheritsLoose-CdLKJotq.js";import"./useResizeObserver-BCyETzCH.js";import"./useIsomorphicEffect-DVIFedV_.js";import"./MenuItem-4TlDY1Kz.js";import"./defaultItemToString-DDHghiWu.js";import"./useAttachedMenu-CaZB8pPl.js";import"./environment-DRRHKtsv.js";import"./useControllableState-V9mbUyAP.js";import"./index-DhDO8wix.js";import"./mergeRefs-BH0-8uDG.js";import"./getFocusableElements-D5asDxIQ.js";import"./index-DlON_jEx.js";import"./useClickOutside-DWypRX3L.js";import"./AccordionItem-eq1ALSH6.js";import"./index-DQkbsfso.js";import"./LayerContext-GcSHHzWD.js";import"./clamp-ekNJC_Xv.js";import"./Search-CWKAzAm9.js";import"./FormContext-DSzmPTx3.js";import"./bucket-17-BllJ5u8B.js";import"./Checkbox-CzpdjPlk.js";import"./hasHelperText-CcJ_VphT.js";import"./useNormalizedInputProps-BZANx6sx.js";import"./RadioButton-fczH4mn3.js";import"./DatePicker-nt285UoO.js";import"./Dropdown-_x0F562F.js";import"./downshift.esm-ZEVy7PK5.js";import"./FormGroup-BIeIpe-P.js";import"./MultiSelect-CtWimIAt.js";import"./NumberInput-CfIwAqJt.js";import"./bucket-18-aAg1LvNk.js";import"./RadioButtonGroup-DV7r74q1.js";import"./index-BSGBYedF.js";import"./usePrefersReducedMotion-CZZuvD3e.js";import"./usePresence-CXdSuTbY.js";import"./ActionSet-CmcHOFJX.js";import"./ButtonSet-DrG0pm-d.js";import"./InlineLoading-CCvbtFcx.js";import"./useWindowResize-C93uwJvh.js";import"./TagSet-BFYOnrl6.js";import"./Tag-B-aCUTpK.js";import"./DefinitionTooltip-_EjgHrSa.js";import"./DismissibleTag-C0WTodud.js";import"./ComposedModal-BbkndDcL.js";import"./isTopmostVisibleModal-DhTukNKH.js";import"./wrapFocus-Db92jthA.js";import"./usePortalTarget-BFC_5oFv.js";import"./OperationalTag-BG5ZRFSH.js";import"./SkeletonText-DcnODhYb.js";import"./getNodeTextContent-CjFansOq.js";import"./TextInput-qtdD64sq.js";import"./getAnnouncement-B0n4vXaG.js";const C=r(()=>e.createElement(v,{omitCodedExample:!0,blocks:[{description:"The `Datagrid` supports inline editing when used with the `useEditableCell` hook (previously named `useInlineEdit` in v1) and columns are provided the required configuration. The four data types supported are strings, numbers, dates, and\n        selection (dropdown)."},{description:`Below are example column configurations for the supported inline edit data types:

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
//# sourceMappingURL=EditableCell.stories-CqlH2bpk.js.map
