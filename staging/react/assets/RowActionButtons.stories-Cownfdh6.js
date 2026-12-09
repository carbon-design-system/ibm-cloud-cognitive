var B=Object.defineProperty;var i=(t,a)=>B(t,"name",{value:a,configurable:!0});import{R as e,aj as H,r as g,C as v}from"./iframe-nQ7LIX8-.js";import{s as P,m as A}from"./_storybook-styles-B8o0FymU.js";import{D as h}from"./DatagridActions-Bxnx-zzm.js";import{D}from"./DatagridPagination-imVgLu4N.js";import{A as o}from"./getArgTypes-Ci8wh0IQ.js";import{D as w,u as b}from"./useDatagrid-mabFO0AZ.js";import{u as k}from"./useActionsColumn-DdrDvrHp.js";import{u as f}from"./useStickyColumn-UHbnsFZS.js";import{u as E}from"./useSelectRows-BJH_E5ch.js";import{u as I}from"./useDisableSelectRows-cAZ92SwL.js";import{c as C}from"./bucket-7-Br6s9aIP.js";import{T}from"./bucket-20-DqnJazTN.js";import{a as u}from"./bucket-0-C6iOPY0a.js";import"./preload-helper-Cc2_yIPf.js";import"./bucket-2-VTXxkGsL.js";import"./index-C0qaiPE7.js";import"./index-DCGnwdpv.js";import"./bucket-8-C5vWEa3m.js";import"./bucket-21-C6QKV_5e.js";import"./MenuItem-4TlDY1Kz.js";import"./Text-BkUtfQvA.js";import"./defaultItemToString-DDHghiWu.js";import"./useAttachedMenu-CaZB8pPl.js";import"./environment-DRRHKtsv.js";import"./useControllableState-V9mbUyAP.js";import"./ComposedModal-BbkndDcL.js";import"./mergeRefs-BH0-8uDG.js";import"./index-DQkbsfso.js";import"./LayerContext-GcSHHzWD.js";import"./clamp-ekNJC_Xv.js";import"./isTopmostVisibleModal-DhTukNKH.js";import"./InlineLoading-CCvbtFcx.js";import"./ButtonSet-DrG0pm-d.js";import"./wrapFocus-Db92jthA.js";import"./OverflowMenuItem-DEznlWNO.js";import"./TableToolbarSearch-Cj-OQQmz.js";import"./wrapComponent-DeT87tZT.js";import"./Search-CWKAzAm9.js";import"./useNoInteractiveChildrenForLabel-BPZ8RlAN.js";import"./FormContext-DSzmPTx3.js";import"./bucket-17-BllJ5u8B.js";import"./TableToolbar-DhSFTSSv.js";import"./TableRow-DyHLVxTU.js";import"./bucket-1-Buat3XY0.js";import"./index-CBRRrD0E.js";import"./index-Cuy5JzYF.js";import"./bucket-14-DZT2zw3R.js";import"./useOutsideClick-Do6Vw_Cj.js";import"./Dropdown-_x0F562F.js";import"./downshift.esm-ZEVy7PK5.js";import"./inheritsLoose-CdLKJotq.js";import"./useNormalizedInputProps-BZANx6sx.js";import"./index-DhDO8wix.js";import"./useFilterContext-CM4oGJMM.js";import"./useIsomorphicEffect-DVIFedV_.js";import"./bucket-6-Cf3403mM.js";import"./bucket-16-YBdXo9yx.js";import"./Pagination-B6KsziOP.js";import"./usePreviousValue-D3fqcfE-.js";import"./Select-B03V29tE.js";import"./hasHelperText-CcJ_VphT.js";import"./SelectItem-CSF3-u3u.js";import"./MultiSelect-CtWimIAt.js";import"./Checkbox-CzpdjPlk.js";import"./devtools-COVmGkTg.js";import"./ErrorEmptyState-Dqm7dsmG.js";import"./EmptyState-BmkRO0pj.js";import"./EmptyStateV2.deprecated-r9rH8PLz.js";import"./Link-BZ61Cmzt.js";import"./ErrorIllustration-CZAQTVWW.js";import"./useId-scag_-XL.js";import"./uuidv4-Fbcg8Vng.js";import"./NoDataEmptyState-EIDt9qNC.js";import"./NoDataIllustration-BqQd401H.js";import"./NotFoundEmptyState-COCLCrT4.js";import"./NotFoundIllustration-jzMPlHji.js";import"./index.esm-DADzbtN6.js";import"./usePreviousValue-Bcagg_wM.js";import"./useResizeObserver-BCyETzCH.js";import"./getFocusableElements-D5asDxIQ.js";import"./index-DlON_jEx.js";import"./index-MGKnbw3A.js";import"./props-helper-yNeXm3v_.js";import"./useClickOutside-DWypRX3L.js";import"./AccordionItem-eq1ALSH6.js";import"./RadioButton-fczH4mn3.js";import"./DatePicker-nt285UoO.js";import"./FormGroup-BIeIpe-P.js";import"./NumberInput-CfIwAqJt.js";import"./bucket-18-aAg1LvNk.js";import"./RadioButtonGroup-DV7r74q1.js";import"./index-BSGBYedF.js";import"./usePrefersReducedMotion-CZZuvD3e.js";import"./usePresence-CXdSuTbY.js";import"./ActionSet-CmcHOFJX.js";import"./useWindowResize-C93uwJvh.js";import"./TagSet-BFYOnrl6.js";import"./Tag-B-aCUTpK.js";import"./DefinitionTooltip-_EjgHrSa.js";import"./DismissibleTag-C0WTodud.js";import"./usePortalTarget-BFC_5oFv.js";import"./OperationalTag-BG5ZRFSH.js";import"./SkeletonText-DcnODhYb.js";import"./getNodeTextContent-CjFansOq.js";import"./Icon.Skeleton-CN7Lo627.js";import"./TableSelectRow-qtlHhJ0i.js";const R=i(()=>e.createElement(H,{omitCodedExample:!0,blocks:[{title:"Actions column",description:"This will add row actions (if more than two actions are provided an OverflowMenu component will be used) to the cells on the column marked with `isAction: true`. Each action button callback will include the actionId and the row object.\n- Include useActionsColumn hook\n- Add `isAction = true` to the column object in which you which to add the overflow menu actions\n- Add `rowActions = []` array to the props\n  - `rowActions[].id` for callback to identify the action is called\n  - `rowActions[].onClick(actionId: string, row: Row, event: ClickEvent)` callback on menuitem clicked. [Row properties](https://react-table.tanstack.com/docs/api/useTable#row-properties)\n  - `rowActions[].shouldHideMenuItem(row: Row)` callback to hide this menuitem. [Row properties](https://react-table.tanstack.com/docs/api/useTable#row-properties)\n  - `rowActions[].shouldDisableMenuItem(row: Row)` callback to disable this menuitem. [Row properties](https://react-table.tanstack.com/docs/api/useTable#row-properties)\n    - This will override `rowActions[].disabled` (from Carbon) because `shouldDisableMenuItem` is more specific to the row.\n  - each action object can take all the props from OverflowMenuItem props, see [carbon docs](https://react.carbondesignsystem.com/?path=/docs/components-overflowmenu--default#overflowmenu)\n        ",source:{code:`
const columns = [
  // other columns
  {
    Header: '',
    accessor: 'actions',
    isAction: true,
  },
];
const onActionClick = (actionId, row, event) => {};
const datagridState = useDatagrid(
  {
    columns,
    data,
    rowActions: [
      {
        id: 'edit',
        itemText: 'Edit',
        onClick: onActionClick,
      },
      {
        id: 'hidden',
        itemText: 'Hidden item',
        onClick: onActionClick,
        shouldHideMenuItem: () => true,
      },
      {
        id: 'delete',
        itemText: 'Delete',
        hasDivider: true,
        isDelete: true,
        onClick: onActionClick,
      },
    ],
  },
  useActionsColumn
);

return <Datagrid datagridState={datagridState} />;`}}]}),"DocsPage");R.__docgenInfo={description:"",methods:[],displayName:"DocsPage"};const{action:s}=__STORYBOOK_MODULE_ACTIONS__,Ko={title:"Deprecated/Datagrid/RowActionButtons",component:w,tags:["autodocs"],parameters:{chromatic:{disableSnapshot:!0},styles:P,docs:{page:R},layout:"fullscreen"},argTypes:{featureFlags:{table:{disable:!0}}}},S=[{Header:"Row Index",accessor:i((t,a)=>a,"accessor"),id:"rowIndex"},{Header:"First Name",accessor:"firstName"},{Header:"Last Name",accessor:"lastName"},{Header:"Age",accessor:"age",width:90},{Header:"Visits",accessor:"visits",width:100},{Header:"Someone 1",accessor:"someone1"},{Header:"Someone 2",accessor:"someone2"},{Header:"Someone 3",accessor:"someone3"}],r={gridTitle:"Data table title",gridDescription:"Additional information if needed",useDenseHeader:!1,rowActions:[{id:"edit",itemText:"Edit",icon:C,onClick:s("Clicked row action: edit")},{id:"delete",itemText:"Delete",icon:T,isDelete:!0,onClick:s("Clicked row action: delete"),align:"top-right"}]},M=i(({...t})=>{const a=e.useMemo(()=>[...S,{Header:"",accessor:"actions",isAction:!0}],[]),[n]=g.useState(A(10)),p=e.useMemo(()=>n,[n]),l=b({columns:a,data:p,initialState:{pageSize:10,pageSizes:[5,10,25,50]},DatagridActions:h,DatagridPagination:D,...t.defaultGridProps},f,k);return e.createElement(w,{datagridState:l})},"RowActionButtons"),x=i(({...t})=>e.createElement(M,{defaultGridProps:{...t}}),"RowActionButtonTemplateWrapper"),N={gridTitle:r.gridTitle,gridDescription:r.gridDescription,useDenseHeader:r.useDenseHeader,rowActions:r.rowActions},_="With row action buttons",c=x.bind({});c.storyName=_;c.argTypes={gridTitle:o.gridTitle,gridDescription:o.gridDescription,useDenseHeader:o.useDenseHeader,rowActions:o.rowActions};c.args={...N};const O=i(({...t})=>{const a=e.useMemo(()=>[...S,{Header:"",accessor:"actions",sticky:"right",isAction:!0}],[]),[n]=g.useState(A(10)),p=e.useMemo(()=>n,[n]),l=b({columns:a,data:p,initialState:{pageSize:10,pageSizes:[5,10,25,50]},DatagridActions:h,DatagridPagination:D,...t.defaultGridProps},f,k);return e.createElement(w,{datagridState:l})},"RowActionButtonsOverflow"),G=i(({...t})=>e.createElement(O,{defaultGridProps:{...t}}),"RowActionButtonOverflowTemplateWrapper"),U={gridTitle:r.gridTitle,gridDescription:r.gridDescription,useDenseHeader:r.useDenseHeader,rowActions:[{id:"edit",itemText:"Edit",icon:C,onClick:s("Clicked row action: edit")},{id:"approve",itemText:"Approve",icon:v,onClick:s("Clicked row action: approve")},{id:"delete",itemText:"Delete",icon:T,isDelete:!0,hasDivider:!0,onClick:s("Clicked row action: delete")}]},z="With many row action buttons",d=G.bind({});d.storyName=z;d.argTypes={gridTitle:o.gridTitle,gridDescription:o.gridDescription,useDenseHeader:o.useDenseHeader,rowActions:o.rowActions};d.args={...U};const W=i(({...t})=>{const a=e.useMemo(()=>[...S,{Header:"",accessor:"actions",sticky:"right",isAction:!0}],[]),[n]=g.useState(A(50)),p=e.useMemo(()=>n,[n]),l=b({columns:a,data:p,initialState:{pageSize:10,pageSizes:[5,10,25,50]},DatagridActions:h,DatagridPagination:D,endPlugins:[I],shouldDisableSelectRow:i(y=>y.id%5===0,"shouldDisableSelectRow"),...t.defaultGridProps},f,k,E);return e.createElement(w,{datagridState:l})},"RowActionButtonsBatchActions"),j=i(()=>[{label:"Duplicate",renderIcon:u,onClick:s("Clicked batch action button")},{label:"Add",renderIcon:u,onClick:s("Clicked batch action button")},{label:"Publish to catalog",renderIcon:u,onClick:s("Clicked batch action button")},{label:"Download",renderIcon:u,onClick:s("Clicked batch action button")},{label:"Delete",renderIcon:u,onClick:s("Clicked batch action button"),hasDivider:!0,kind:"danger"}],"getBatchActions"),F=i(({...t})=>e.createElement(W,{defaultGridProps:{...t}}),"RowActionButtonBatchTemplateWrapper"),L={gridTitle:r.gridTitle,gridDescription:r.gridDescription,useDenseHeader:r.useDenseHeader,rowActions:r.rowActions,toolbarBatchActions:j(),batchActions:!0},Y="With row action buttons and batch actions",m=F.bind({});m.storyName=Y;m.argTypes={gridTitle:o.gridTitle,gridDescription:o.gridDescription,useDenseHeader:o.useDenseHeader,rowActions:o.rowActions,batchActions:o.batchActions};m.args={...L};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  return <RowActionButtons defaultGridProps={{
    ...args
  }} />;
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  return <RowActionButtonsOverflow defaultGridProps={{
    ...args
  }} />;
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`({
  ...args
}) => {
  return <RowActionButtonsBatchActions defaultGridProps={{
    ...args
  }} />;
}`,...m.parameters?.docs?.source}}};const Vo=["RowActionButtonsUsageStory","ManyRowActionButtonsUsageStory","RowActionButtonsBatchActionsUsageStory"];export{d as ManyRowActionButtonsUsageStory,m as RowActionButtonsBatchActionsUsageStory,c as RowActionButtonsUsageStory,Vo as __namedExportsOrder,Ko as default};
//# sourceMappingURL=RowActionButtons.stories-Cownfdh6.js.map
